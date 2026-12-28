// Vérifications des labs guidés : ./labo lab 1 à 12. Chaque ligne : [ce qui est vérifié, vrai ou faux, piste].
const html = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const util = async (o, nom) => (await o.admin(`/users?username=${encodeURIComponent(nom)}&exact=true&briefRepresentation=false`))[0];
const groupes = async (o, u) => (u ? (await o.admin(`/users/${u.id}/groups`)).map((g) => g.name) : []);
const client = async (o, id) => (await o.admin(`/clients?clientId=${encodeURIComponent(id)}`))[0];
const roles = async (o, u, quoi = '/composite') => (u ? (await o.admin(`/users/${u.id}/role-mappings/realm${quoi}`)).map((r) => r.name) : []);
const oui = (a, b) => [...a].sort().join() === [...b].sort().join();

// Connexion OIDC par le banc d'essai : rend les claims de l'ID token, ou null.
async function essaiOidc(o, id, nom, mdp) {
  const c = await client(o, id);
  if (!c) return null;
  const secret = c.publicClient ? '' : (await o.admin(`/clients/${c.id}/client-secret`)).value || '';
  const va = o.navigateur(), r = await o.identifie(va, await va(`${o.AP}/essai/oidc`, { method: 'POST', body: new URLSearchParams({ id, secret, scope: 'openid profile email' }) }), nom, mdp);
  const j = r?.html.match(/<h2>ID token[^<]*<\/h2><pre>([\s\S]*?)<\/pre>/)?.[1];
  return j ? JSON.parse(html(j)) : null;
}
async function essaiSaml(o, nom, mdp) {
  const va = o.navigateur(), r = await o.identifie(va, await va(`${o.AP}/essai/saml/demarrer`), nom, mdp), x = r?.html.match(/name="SAMLResponse" value="([^"]+)"/i)?.[1];
  if (!x) return null;
  const p = await va(`${o.AP}/essai/saml`, { method: 'POST', body: new URLSearchParams({ SAMLResponse: html(x) }) });
  return { ok: p.html.includes('Réponse SAML reçue') && !p.html.includes('<b>NON</b>'), attrs: Object.fromEntries([...p.html.matchAll(/<tr><td><b>([^<]*)<\/b><\/td><td>([^<]*)<\/td><\/tr>/g)].map((m) => [html(m[1]), html(m[2])])) };
}
// Que montre Keycloak juste après le mot de passe, à l'entrée de l'appli Achats ?
async function apresMotDePasse(o, nom, mdp) {
  const va = o.navigateur(), r = await o.identifie(va, await va(`${o.AP}/connexion`), nom, mdp);
  if (!r) return 'refus';
  return r.html.includes('Session ouverte via') ? 'entre' : /id="kc-(otp-login|totp-settings)-form"/.test(r.html) ? 'otp' : 'refus';
}
const politique = (r, n) => Number(r.passwordPolicy?.match(new RegExp(`${n}\\((\\d+)\\)`))?.[1] || 0);

export const verifs = {
  async 1(o) {
    const u = await util(o, 'lina'), attr = (await o.admin('/users/profile')).attributes.find((a) => a.name === 'matricule'), cr = u ? await o.admin(`/users/${u.id}/credentials`) : [];
    return [
      ['Lina existe et son compte est actif', !!u?.enabled, 'Users, Add user, identifiant lina en minuscules'],
      ['Son e-mail est lina@entreprise.example', u?.email === 'lina@entreprise.example'],
      ['L’attribut matricule est déclaré dans le profil', !!attr, 'Realm settings, User profile, Create attribute'],
      ['Seul un administrateur peut modifier le matricule', !!attr && oui(attr.permissions?.edit || [], ['admin']), 'dans l’attribut, partie Permission'],
      ['Le matricule de Lina est E-1042', u?.attributes?.matricule?.[0] === 'E-1042'],
      ['Lina a choisi son mot de passe', cr.some((c) => c.type === 'password') && !u.requiredActions?.includes('UPDATE_PASSWORD'), 'connecte-toi en tant que Lina et change le mot de passe temporaire'],
    ];
  },
  async 2(o) {
    const u = await util(o, 'lina'), g = (await o.admin('/groups')).find((x) => x.name === 'support'), direct = u ? (await o.admin(`/users/${u.id}/role-mappings/realm`)).map((x) => x.name) : [];
    const rg = g ? (await o.admin(`/groups/${g.id}/role-mappings/realm`)).map((x) => x.name) : [], dansGroupe = (await groupes(o, u)).includes('support');
    return [
      ['Le rôle tickets-lecture existe', (await o.admin('/roles')).some((x) => x.name === 'tickets-lecture'), 'Realm roles, Create role'],
      ['Le groupe support existe', !!g], ['Le groupe support porte le rôle', rg.includes('tickets-lecture'), 'dans le groupe, onglet Role mapping'],
      ['Lina est dans le groupe support', dansGroupe],
      ['Lina reçoit le rôle par le groupe', (await roles(o, u)).includes('tickets-lecture')],
      ['Le rôle n’est pas donné directement à Lina', !!u && !direct.includes('tickets-lecture'), 'retire le rôle de la fiche de Lina : seul le groupe doit le donner'],
    ];
  },
  async 3(o) {
    const j = await (await fetch(`${o.KC}/realms/entreprise/protocol/openid-connect/token`, { method: 'POST', body: new URLSearchParams({ grant_type: 'password', client_id: 'admin-cli', username: 'karim', password: 'karim-labo' }) })).json();
    const api = (c, m = 'GET', b) => fetch(`${o.KC}/admin/realms/entreprise${c}`, { method: m, headers: { authorization: `Bearer ${j.access_token}`, 'content-type': 'application/json' }, body: b && JSON.stringify(b) });
    const lu = j.access_token ? await api('/users?max=100') : null, vus = lu?.ok ? (await lu.json()).map((u) => u.username) : [], awa = await util(o, 'awa'), moi = await util(o, 'karim');
    const ecrit = async (u) => (await api(`/users/${u.id}`, 'PUT', u)).status;
    return [
      ['Les permissions fines sont activées', (await o.admin('')).adminPermissionsEnabled === true, 'Realm settings, General, Admin Permissions'],
      ['Karim voit Awa, qui est dans compta', vus.includes('awa'), 'vérifie le rôle query-users de Karim et la permission sur le groupe compta'],
      ['Karim ne voit pas les autres comptes', vus.length > 0 && vus.every((x) => x === 'awa'), vus.length ? `il voit : ${vus.join(', ')}` : 'il ne voit personne'],
      ['Karim peut modifier Awa', !!j.access_token && await ecrit(awa) === 204, 'ajoute manage-members à la permission'],
      ['Karim ne peut pas se modifier lui-même', !!j.access_token && await ecrit(moi) === 403],
      ['Karim ne peut pas lire la configuration des applis', !!j.access_token && !(await api('/clients')).ok || (await (await api('/clients')).json()).length === 0],
    ];
  },
  async 4(o) {
    const c = await client(o, 'appli-frais'), cl = c ? await essaiOidc(o, 'appli-frais', 'awa', 'awa-labo') : null;
    return [
      ['Le client appli-frais existe et exige un secret', !!c && !c.publicClient, 'Clients, Create client, Client authentication sur On'],
      ['Seul le flux standard est ouvert', !!c && c.standardFlowEnabled && !c.implicitFlowEnabled && !c.directAccessGrantsEnabled && !c.serviceAccountsEnabled, 'décoche les autres cases de Authentication flow'],
      ['Une seule adresse de retour, sans étoile', !!c && c.redirectUris.length === 1 && c.redirectUris[0] === `${o.AP_PUB}/essai/oidc/retour`],
      ['PKCE est obligatoire en S256', c?.attributes?.['pkce.code.challenge.method'] === 'S256', 'onglet Advanced, ou étape Capability config'],
      ['Awa se connecte par le banc d’essai', !!cl], ['Le jeton contient ses groupes', !!cl?.groupes?.includes('compta'), 'ajoute le mapper Group Membership, nom de claim groupes, Full group path sur Off'],
    ];
  },
  async 5(o) {
    const c = await client(o, `${o.AP_PUB}/essai/saml`), r = c ? await essaiSaml(o, 'awa', 'awa-labo') : null;
    return [
      ['L’appli SAML est déclarée avec le bon Entity ID', c?.protocol === 'saml', 'le Client ID doit être l’adresse exacte affichée par le banc d’essai'],
      ['Awa arrive avec une réponse SAML acceptée', !!r?.ok, 'onglet Keys : Client signature required sur Off'],
      ['L’assertion elle-même est signée', c?.attributes?.['saml.assertion.signature'] === 'true', 'Settings, Signature and Encryption, Sign assertions'],
      ['L’attribut email est transmis', r?.attrs.email === 'awa@entreprise.example'], ['L’attribut prenom est transmis', r?.attrs.prenom === 'Awa'], ['L’attribut groupes est transmis', !!r?.attrs.groupes?.includes('compta')],
    ];
  },
  async 6(o) {
    const r = await o.admin(''), awa = await util(o, 'awa'), karim = await util(o, 'karim');
    return [
      ['Un parcours de connexion copié remplace celui d’origine', r.browserFlow !== 'browser', 'Authentication, menu du flow, Bind flow, Browser flow'],
      ['Le rôle mfa-obligatoire existe et Awa le porte', (await roles(o, awa)).includes('mfa-obligatoire')],
      ['Karim ne porte pas ce rôle', !(await roles(o, karim)).includes('mfa-obligatoire')],
      ['Awa doit passer par le code à usage unique', await apresMotDePasse(o, 'awa', 'awa-labo') === 'otp', 'le sous-parcours doit être Conditional, la condition Required, et OTP Form Required'],
      ['Karim entre avec son mot de passe seul', await apresMotDePasse(o, 'karim', 'karim-labo') === 'entre'],
    ];
  },
  async 7(o) {
    const r = await o.admin('');
    return [
      ['Longueur minimale de 12 caractères ou plus', politique(r, 'length') >= 12, 'Authentication, Policies, Password policy'],
      ['Les 5 derniers mots de passe sont refusés', politique(r, 'passwordHistory') >= 5], ['Le mot de passe ne peut pas être l’identifiant', /notUsername/.test(r.passwordPolicy || '')],
      ['Le lien Mot de passe oublié est ouvert', r.resetPasswordAllowed === true, 'Realm settings, Login, Forgot password'],
      ['Keycloak sait envoyer des e-mails', r.smtpServer?.host === 'appli' && String(r.smtpServer?.port) === '2525', 'Realm settings, Email : hôte appli, port 2525'],
      ['Le blocage après des échecs répétés est actif', r.bruteForceProtected === true && r.failureFactor <= 10, 'Realm settings, Security defenses, Brute force detection'],
      ['Un e-mail de réinitialisation est arrivé', /initialis|reset/i.test(await (await fetch(`${o.AP}/courrier`)).text()), 'utilise le lien Mot de passe oublié avec le compte de Lina'],
    ];
  },
  async 8(o) {
    const r = await o.admin(''), awa = await util(o, 'awa');
    return [
      ['Une session inactive se ferme en 15 minutes ou moins', r.ssoSessionIdleTimeout <= 900, 'Realm settings, Sessions, SSO Session Idle'],
      ['Aucune session ne dépasse 8 heures', r.ssoSessionMaxLifespan <= 28800], ['L’access token dure 5 minutes ou moins', r.accessTokenLifespan <= 300],
      ['Un jeton de renouvellement ne sert qu’une fois', r.revokeRefreshToken === true && r.refreshTokenMaxReuse === 0, 'Realm settings, Tokens, Revoke Refresh Token'],
      ['Awa n’a plus de session ouverte', (await o.admin(`/users/${awa.id}/sessions`)).length === 0, 'fiche d’Awa, Sessions, Logout all sessions'],
    ];
  },
  async 9(o) {
    const f = (await o.admin('/components?type=org.keycloak.storage.UserStorageProvider')).find((x) => x.providerId === 'ldap'), s = await util(o, 'salma'), g = await groupes(o, s);
    return [
      ['L’annuaire est relié', !!f, 'User federation, Add LDAP providers'], ['L’annuaire est en lecture seule', f?.config.editMode?.[0] === 'READ_ONLY'],
      ['Keycloak utilise le compte de service, pas l’administrateur', !!f?.config.bindDn?.[0]?.startsWith('cn=keycloak,ou=services')],
      ['Salma vient de l’annuaire', !!s && (s.federationLink || s.origin) === f?.id, 'Users, recherche salma : cela déclenche l’import'],
      ['Salma se connecte avec son mot de passe d’annuaire', !!s && !!(await essaiCompte(o, 'salma', 'salma-labo'))], ['Le groupe paie de l’annuaire est repris', g.includes('paie'), 'ajoute le mapper group-ldap-mapper, puis Sync LDAP groups to Keycloak'],
    ];
  },
  async 10(o) {
    const r = await o.admin(''), awa = await util(o, 'awa'), c = await o.admin(`/users/${awa.id}/credentials`);
    return [
      ['Les passkeys sont proposées à la connexion', r.webAuthnPolicyPasswordlessPasskeysEnabled === true, 'Realm settings, Login, Enable Passkeys'],
      ['La vérification de la personne est exigée', r.webAuthnPolicyPasswordlessUserVerificationRequirement === 'required', 'Authentication, Policies, Webauthn Passwordless Policy'],
      ['Awa a enregistré une passkey', c.some((x) => x.type === 'webauthn-passwordless'), 'dans l’espace personnel d’Awa, Signing in'],
    ];
  },
  async 11(o) {
    const r = await o.admin(''), k = await util(o, 'karim'), c = await client(o, 'appli-achats'), b = k ? await o.admin(`/attack-detection/brute-force/users/${k.id}`) : {};
    let entre = (await o.sso('karim', 'karim-labo')).ok;
    // Troisième appel : la réparation demandée est un mot de passe conforme à la politique du lab 7. On remet ensuite celui du labo.
    if (!entre && k?.enabled && !b.disabled) { entre = (await o.sso('karim', 'Karim-Revient-2027')).ok; await o.admin(`/attack-detection/brute-force/users/${k.id}`, 'DELETE'); if (entre) { await motDePasse(o, k, r, 'karim-labo'); console.log('  Karim entre avec Karim-Revient-2027. Son mot de passe redevient karim-labo pour les autres labs.'); } }
    return [
      ['Les événements de connexion sont enregistrés', r.eventsEnabled === true, 'Realm settings, Events, User events settings'], ['Les événements d’administration aussi', r.adminEventsEnabled === true],
      ['Le compte de Karim est actif', !!k?.enabled], ['Karim n’est pas bloqué', !b.disabled], ['L’appli Achats est active', c.enabled],
      ['Karim entre dans l’appli', entre, 'relis les événements de Karim : le code d’erreur dit où chercher'],
    ];
  },
  async 12(o) {
    const u = await util(o, 'nadia'), g = await groupes(o, u), c = await client(o, 'appli-projets'), cl = c && u ? await essaiOidc(o, 'appli-projets', 'nadia', 'Projet-Pilote-2027') : null, r = await o.admin('');
    return [
      ['Nadia existe, active, avec son e-mail', !!u?.enabled && u.email === 'nadia@entreprise.example'], ['Nadia est dans le groupe projets', g.includes('projets')],
      ['Le groupe projets donne le rôle projets-edition', (await roles(o, u)).includes('projets-edition') && !(await roles(o, u, '')).includes('projets-edition')],
      ['Le client appli-projets est confidentiel, flux standard seul, PKCE S256', !!c && !c.publicClient && c.standardFlowEnabled && !c.directAccessGrantsEnabled && !c.implicitFlowEnabled && c.attributes?.['pkce.code.challenge.method'] === 'S256'],
      ['Son adresse de retour est exacte', !!c && oui(c.redirectUris, [`${o.AP_PUB}/essai/oidc/retour`])], ['Nadia se connecte avec Projet-Pilote-2027', !!cl],
      ['Son jeton contient le claim equipe = Pilotage', cl?.equipe === 'Pilotage'], ['Le mot de passe oublié est ouvert et le blocage actif', r.resetPasswordAllowed && r.bruteForceProtected],
      ['Les événements sont enregistrés', r.eventsEnabled && r.adminEventsEnabled],
    ];
  },
};
// Un compte peut-il ouvrir une session Keycloak, même sans compte dans l'appli ?
async function essaiCompte(o, nom, mdp) {
  const va = o.navigateur(), r = await o.identifie(va, await va(`${o.AP}/connexion`), nom, mdp);
  return !!r && /Appli Achats<\/a>/.test(r.html);
}

// Pose un mot de passe du labo, trop court pour la politique du lab 7 : elle est mise de côté un instant, puis remise.
async function motDePasse(o, k, r, value) {
  await o.admin('', 'PUT', { ...r, passwordPolicy: '' });
  try { await o.admin(`/users/${k.id}/reset-password`, 'PUT', { type: 'password', value, temporary: false }); } finally { await o.admin('', 'PUT', r); }
}
export async function panneLab(o, n) {
  const k = await util(o, 'karim'), r = await o.admin('');
  // remet Karim en état avant de poser la panne
  await o.admin(`/attack-detection/brute-force/users/${k.id}`, 'DELETE');
  await o.admin(`/users/${k.id}`, 'PUT', { ...k, enabled: n !== '4' });
  await motDePasse(o, k, r, n === '6' ? 'un-mot-de-passe-perdu' : 'karim-labo');
  await o.admin('', 'PUT', { ...r, bruteForceProtected: true, failureFactor: Math.min(r.failureFactor || 30, 5), waitIncrementSeconds: 900, maxFailureWaitSeconds: 3600 });
  if (n === '5') for (let i = 0; i < 6; i++) await o.sso('karim', `faux-${i}`);
  console.log(`Panne ${n} en place. Ticket de Karim : « Impossible d’entrer dans l’appli Achats. C’est urgent. »\nTeste avec karim / karim-labo, puis lis les événements dans Keycloak. Vérifie avec : ./labo lab 11`);
}
