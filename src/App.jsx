/**
 * eSenGuide — Assistant Administratif Sénégal
 * v2.0 — UI/UX upgrade : responsive, icônes SVG, animations, branding, footer
 * Auteur : Harouna MBAYE — Data Scientist
 */

import { useState, useRef, useEffect, useCallback, memo } from "react";

// ─── Icônes SVG inline (0 dépendance externe) ────────────────────────────────
const Icon = {
  Menu:      () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  Close:     () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Moon:      () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  Sun:       () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>,
  Send:      () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  PDF:       () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  Link:      () => <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
  DocList:   () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  CheckList: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>,
  MapPin:    () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  Clock:     () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Wallet:    () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
  Trash:     () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>,
  Bot:       () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><line x1="9" y1="17" x2="9.01" y2="17"/><line x1="15" y1="17" x2="15.01" y2="17"/></svg>,
  Warning:   () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
};

// ─── Base de connaissance locale (embarquée dans le JS) ──────────────────────
// Répond SANS backend et SANS internet pour les démarches connues
const KB_LOCAL = {
  cni: {
    categorie:"identite", titre:"Carte Nationale d'Identité (CNI) biométrique CEDEAO",
    reponse:"La CNI est le document officiel d'identification valable 10 ans. Obligatoire à partir de 15 ans, elle permet la libre circulation dans les 15 pays CEDEAO. La démarche est entièrement gratuite.",
    documents:["Extrait d'acte de naissance ou bulletin de naissance (original ou copie certifiée)","Certificat de résidence ou de domicile (chef de quartier ou commissariat)","2 photos d'identité récentes (fond blanc, format 3,5×4,5 cm)","Ancienne CNI en cas de renouvellement (même expirée)","Pour les mineurs : autorisation parentale + CNI du parent"],
    etapes:["Rassemblez les documents (acte de naissance + justificatif domicile + photos)","Rendez-vous au commissariat, gendarmerie ou préfecture de votre département","Déposez le dossier au guichet CNI pour l'enrôlement biométrique (empreintes + photo sur place)","Récupérez le récépissé de dépôt (preuve d'identité provisoire)","Revenez chercher votre CNI dans 10 à 15 jours"],
    lieu:"Commissariat de police, Brigade de gendarmerie, ou Préfecture de votre département",
    cout:"Gratuit (première demande et renouvellement normal)", delai:"10 à 15 jours ouvrables",
    lien:"https://www.e-senegal.sn",
    conseil:"Ne jamais payer un intermédiaire — la CNI est GRATUITE. CNI expirée = amende de 6 000 FCFA (12 000 FCFA en récidive).",
    keywords:["cni","carte nationale","carte d identite","identite","nin","biometrique","renouveler cni","piece d identite"],
  },
  passeport: {
    categorie:"identite", titre:"Passeport biométrique sénégalais",
    reponse:"Le passeport biométrique est valable 5 ans et est le seul document permettant de voyager hors de l'espace CEDEAO. Il est délivré par la DPETV (Direction de la Police des Étrangers et des Titres de Voyage) à Dieuppeul, Dakar.",
    documents:["CNI biométrique CEDEAO en cours de validité (original + copie recto-verso)","Extrait d'acte de naissance de moins d'un an","Timbre fiscal de 20 000 FCFA (acheté à la Trésorerie — quittance officielle)","Pour mineur : autorisation parentale légalisée + copie CNI du parent"],
    etapes:["Achetez le timbre fiscal de 20 000 FCFA à la Trésorerie","Rendez-vous à la DPETV à Dieuppeul (Dakar) ou commissariat régional","Déposez le dossier complet au guichet","Passez l'enrôlement biométrique (empreintes + photo prise sur place)","Récupérez le passeport en 2 à 3 semaines"],
    lieu:"DPETV — Quartier Dieuppeul, Dakar (ou commissariats régionaux)",
    cout:"20 000 FCFA (timbre fiscal) — 10 000 FCFA étudiant — 40 000 FCFA en cas de perte",
    delai:"2 à 3 semaines",
    lien:"https://www.e-senegal.sn",
    conseil:"Ne jamais payer de frais à des démarcheurs — le seul paiement est le timbre fiscal. Commencez 6 mois avant expiration.",
    keywords:["passeport","voyage","hors cedeao","international","visas","dpetv"],
  },
  acte_naissance: {
    categorie:"etat_civil", titre:"Extrait d'acte de naissance",
    reponse:"L'extrait d'acte de naissance est délivré à la mairie du lieu de naissance. Il est requis pour presque toutes les démarches administratives et est généralement gratuit.",
    documents:["CNI ou pièce d'identité valide","Connaître la commune et la date exacte de naissance"],
    etapes:["Rendez-vous au service état civil de la mairie de votre lieu de naissance","Présentez votre CNI et précisez la date de naissance","Demandez un extrait ou une copie intégrale selon vos besoins","Récupérez le document immédiatement ou dans la journée"],
    lieu:"Mairie du lieu de naissance (service état civil)",
    cout:"Gratuit ou 200 à 500 FCFA selon la commune", delai:"Sur place ou dans la journée",
    lien:"https://www.e-senegal.sn",
    conseil:"Pour un passeport, demandez un acte de moins d'un an. Si la naissance n'a jamais été enregistrée, passez par le tribunal (jugement supplétif — plusieurs semaines).",
    keywords:["naissance","acte de naissance","extrait","bulletin","etat civil","nee","ne a"],
  },
  casier_judiciaire: {
    categorie:"justice", titre:"Extrait du casier judiciaire — Bulletin n°3",
    reponse:"Le bulletin n°3 du casier judiciaire atteste de votre passé judiciaire. Il est requis pour les concours de la fonction publique, emplois et créations d'entreprise. Sa validité est de 3 mois seulement.",
    documents:["Extrait d'acte de naissance OU CNI originale ou copie certifiée conforme"],
    etapes:["Rendez-vous au greffe du Tribunal Régional de votre LIEU DE NAISSANCE (pas de résidence)","Présentez votre acte de naissance ou CNI","Formulez votre demande de bulletin n°3","Payez le timbre fiscal de 1 500 FCFA","Récupérez le document sous 24 à 48 heures"],
    lieu:"Greffe du Tribunal Régional du lieu de NAISSANCE",
    cout:"1 500 FCFA (timbre fiscal — source : e-Sénégal 2025)", delai:"24 à 48 heures (validité : 3 mois)",
    lien:"https://www.e-senegal.sn",
    conseil:"Tribunal du LIEU DE NAISSANCE, pas de résidence. Si né à Ziguinchor mais habitant Dakar → aller à Ziguinchor. Vérifiez si votre juridiction est sur e-Sénégal.",
    keywords:["casier","judiciaire","bulletin","antecedents","casier vierge","penal"],
  },
  certificat_nationalite: {
    categorie:"etat_civil", titre:"Certificat de nationalité sénégalaise",
    reponse:"Le certificat de nationalité prouve la nationalité sénégalaise. Il est souvent requis pour les démarches consulaires, certains concours et les personnes dont la nationalité peut être douteuse.",
    documents:["Acte de naissance (original ou copie certifiée conforme)","CNI biométrique CEDEAO","Actes de naissance du père et/ou de la mère (selon les cas)"],
    etapes:["Rassemblez les preuves de votre filiation sénégalaise","Rendez-vous au Tribunal Départemental de votre lieu de résidence","Déposez la demande avec les documents requis","Payez le timbre fiscal de 2 000 FCFA","Récupérez le certificat dans le délai indiqué"],
    lieu:"Tribunal Départemental du lieu de résidence",
    cout:"2 000 FCFA (timbre fiscal)", delai:"Quelques jours à plusieurs semaines selon le tribunal",
    lien:"https://www.e-senegal.sn",
    conseil:"Vérifiez auprès du consulat si une copie certifiée conforme est acceptée ou si l'original est requis.",
    keywords:["nationalite","nationalité","certificat de nationalite","senegalais de naissance","preuve nationalite"],
  },
  certificat_residence: {
    categorie:"etat_civil", titre:"Certificat de résidence / Certificat de domicile",
    reponse:"Ce document atteste de votre lieu de résidence. Il est requis pour la CNI, la carte de séjour et de nombreuses démarches. Il est délivré gratuitement.",
    documents:["CNI ou pièce d'identité valide","Justificatif de domicile (facture SENELEC, SDE, quittance de loyer, contrat de bail)"],
    etapes:["Obtenez une attestation auprès de votre chef de quartier ou de village","Faites-la valider au commissariat de police ou à la brigade de gendarmerie","Présentez votre pièce d'identité et le justificatif de domicile"],
    lieu:"Chef de quartier → Commissariat de police ou Brigade de gendarmerie",
    cout:"Gratuit", delai:"Sur place ou dans la journée",
    lien:null,
    conseil:"Conservez toujours des justificatifs de domicile récents (factures SENELEC, SDE, quittances de loyer). Ils sont requis pour presque toutes les démarches.",
    keywords:["residence","domicile","adresse","habitation","certificat domicile","justificatif domicile"],
  },
  ninea: {
    categorie:"entreprise", titre:"NINEA — Numéro d'Identification Fiscale des Entreprises",
    reponse:"Le NINEA est le numéro fiscal unique obligatoire pour toute personne exerçant une activité économique au Sénégal. Il est délivré gratuitement par la DGID.",
    documents:["CNI ou pièce d'identité du demandeur","Formulaire de demande NINEA (disponible au CSF)","Justificatif du lieu d'exercice de l'activité (bail, acte de propriété ou attestation)","Timbre fiscal de 2 000 FCFA (pour entreprises au RCCM)"],
    etapes:["Téléchargez le formulaire au Centre des Services Fiscaux (CSF)","Remplissez avec les informations de votre activité","Déposez le dossier au CSF de votre lieu d'activité","Recevez votre NINEA dans la journée ou sous 48h"],
    lieu:"Centre des Services Fiscaux (CSF) du lieu de domicile fiscal / APIX (BCE)",
    cout:"Gratuit (hors timbre fiscal de 2 000 FCFA pour entreprises au RCCM)", delai:"Dans la journée à 48 heures",
    lien:"https://www.finances.gouv.sn/service/demander-un-ninea/",
    conseil:"Via l'APIX, le NINEA est délivré automatiquement avec le RCCM en 24h. Il est obligatoire avant d'émettre des factures ou signer des contrats officiels.",
    keywords:["ninea","fiscal","impot","impôt","numero fiscal","contribuable","taxe","identification fiscale"],
  },
  entreprise: {
    categorie:"entreprise", titre:"Créer une entreprise individuelle (EI)",
    reponse:"L'entreprise individuelle est la forme la plus simple pour exercer une activité commerciale en son nom propre. Elle se crée en 24 à 48 heures via l'APIX pour 16 000 à 26 000 FCFA.",
    documents:["CNI biométrique CEDEAO (original + copie)","Casier judiciaire de moins de 3 mois (ou déclaration sur l'honneur disponible à l'APIX)","Formulaire d'immatriculation (disponible à l'APIX/BCE)"],
    etapes:["Rendez-vous à l'APIX — Bureau BCE à Dakar (dépôts entre 9h et 11h)","Choisissez si vous souhaitez un nom commercial (+10 000 FCFA pour l'OAPI)","Payez les frais de constitution","Revenez chercher RCCM + NINEA le lendemain (retrait à partir de 15h)"],
    lieu:"APIX — Bureau d'Appui à la Création d'Entreprise (BCE), Dakar / Chambres de commerce régionales",
    cout:"16 000 FCFA sans nom commercial / 26 000 FCFA avec nom commercial",
    delai:"24 à 48 heures",
    lien:"https://investinsenegal.sn",
    conseil:"L'APIX gère tout en un seul endroit. Évitez les intermédiaires. Conservez une copie de tous vos documents d'immatriculation.",
    keywords:["entreprise","creer","ouvrir","individuelle","ei","rccm","commerce","activite commerciale","business","lancer"],
  },
  permis_conduire: {
    categorie:"transport", titre:"Permis de conduire sénégalais",
    reponse:"Le permis de conduire est délivré après formation dans une auto-école agréée et passage de l'examen théorique (code) et pratique (conduite). Il est valable 10 ans.",
    documents:["CNI biométrique CEDEAO","Certificat médical d'aptitude à la conduite (médecin agréé)","Casier judiciaire de moins de 3 mois","2 photos d'identité fond blanc","Acte de naissance"],
    etapes:["Choisissez une auto-école agréée","Passez la visite médicale chez un médecin agréé","Suivez la formation théorique (code) et pratique (conduite)","Passez l'examen code puis l'examen de conduite","Récupérez votre permis au centre d'examen ou à la préfecture"],
    lieu:"Auto-écoles agréées / Direction de la Police de Circulation Routière (DPCR)",
    cout:"150 000 à 250 000 FCFA en formation (variable selon l'auto-école)",
    delai:"Variable selon les examens",
    lien:null,
    conseil:"Le permis sénégalais est reconnu dans toute la CEDEAO. Pour conduire en Europe, demandez un permis international à la DPCR.",
    keywords:["permis","conduire","conduite","auto-ecole","code de la route","vehicule","voiture","moto"],
  },
  esenegal: {
    categorie:"numerique", titre:"S'inscrire sur e-Sénégal (portail officiel)",
    reponse:"e-Sénégal est le portail officiel de services administratifs numériques, développé par SENUM SA dans le cadre du New Deal Technologique. Lancé officiellement en mars 2025, il permet d'effectuer des démarches sans se déplacer.",
    documents:["CNI biométrique CEDEAO avec NIN alphanumérique valide","Connexion internet"],
    etapes:["Rendez-vous sur www.e-senegal.sn ou téléchargez l'app Android (sn.senum.guichetunique)","Créez un compte avec votre NIN figurant sur votre CNI","Vérifiez votre identité selon le processus sécurisé","Accédez aux services disponibles dans votre région"],
    lieu:"En ligne : www.e-senegal.sn / App Android sur Google Play Store",
    cout:"Gratuit", delai:"Inscription immédiate",
    lien:"https://www.e-senegal.sn",
    conseil:"e-Sénégal est en déploiement progressif — tous les services ne sont pas encore disponibles dans toutes les régions. Le NIN alphanumérique (nouvelles CNI) est obligatoire.",
    keywords:["e-senegal","esenegal","inscription","en ligne","numerique","digital","application mobile","senum","guichet unique"],
  },
};

// Index de recherche par mots-clés (normalise les accents pour la comparaison)
const normalize = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const KB_INDEX = Object.entries(KB_LOCAL).map(([key, d]) => ({ key, kws: d.keywords.map(normalize) }));

// Recherche dans la KB locale — retourne une réponse structurée ou null
function searchLocalKB(question) {
  const q = normalize(question);
  for (const { key, kws } of KB_INDEX) {
    if (kws.some(kw => q.includes(kw))) {
      const d = KB_LOCAL[key];
      return {
        categorie: d.categorie,
        titre: d.titre,
        reponse: d.reponse,
        documents: d.documents,
        etapes: d.etapes,
        infos_pratiques: { lieu: d.lieu, cout: d.cout, delai: d.delai },
        lien_esenegal: d.lien || null,
        conseil: d.conseil,
        _source: "kb_locale",
      };
    }
  }
  return null;
}

// ─── Catégories (inchangé) ────────────────────────────────────────────────────
const CATEGORY_CONFIG = {
  etat_civil:  { label: "État civil",  color: "#1D9E75", bg: "#E1F5EE", icon: "📄" },
  identite:    { label: "Identité",    color: "#185FA5", bg: "#E6F1FB", icon: "🪪"  },
  sejour:      { label: "Séjour",      color: "#854F0B", bg: "#FAEEDA", icon: "🏠" },
  foncier:     { label: "Foncier",     color: "#3B6D11", bg: "#EAF3DE", icon: "🏗"  },
  justice:     { label: "Justice",     color: "#A32D2D", bg: "#FCEBEB", icon: "⚖️" },
  entreprise:  { label: "Entreprise",  color: "#534AB7", bg: "#EEEDFE", icon: "🏢" },
  transport:   { label: "Transport",   color: "#993556", bg: "#FBEAF0", icon: "🚗" },
  education:   { label: "Éducation",  color: "#0F6E56", bg: "#E1F5EE", icon: "🎓" },
  sante:       { label: "Santé",      color: "#993C1D", bg: "#FAECE7", icon: "🏥" },
  numerique:   { label: "e-Sénégal", color: "#185FA5", bg: "#E6F1FB", icon: "💻" },
  autre:       { label: "Autre",       color: "#5F5E5A", bg: "#F1EFE8", icon: "📌" },
};

const SUGGESTIONS = [
  "Comment obtenir ma carte nationale d'identité ?",
  "Quels documents pour un passeport ?",
  "Comment créer une entreprise au Sénégal ?",
  "Obtenir un acte de naissance en ligne",
  "Renouveler mon permis de conduire",
  "Obtenir un casier judiciaire",
  "M'inscrire sur e-Sénégal",
  "Créer une entreprise individuelle",
];

// ─── Export PDF (fonctionnalité préservée) ────────────────────────────────────
function exportPDF(history) {
  const win = window.open("", "_blank");
  const rows = history.map(item => {
    const r = item.response;
    if (!r) return "";
    const cat = CATEGORY_CONFIG[r.categorie] || CATEGORY_CONFIG.autre;
    return `
      <div style="margin-bottom:40px;page-break-inside:avoid;border:1px solid #e5e5e0;border-radius:12px;padding:24px;">
        <span style="background:${cat.bg};color:${cat.color};padding:3px 10px;border-radius:20px;font-size:11px;font-family:monospace;">${cat.icon} ${cat.label}</span>
        <h2 style="font-size:18px;font-weight:700;margin:12px 0 8px;">${r.titre}</h2>
        <p style="font-size:14px;color:#555;margin:0 0 16px;line-height:1.6;">${r.reponse}</p>
        ${r.documents?.length?`<div style="margin-bottom:14px;"><div style="font-size:10px;color:${cat.color};font-family:monospace;text-transform:uppercase;margin-bottom:8px;">Documents requis</div>${r.documents.map(d=>`<div style="font-size:13px;padding:4px 0;">• ${d}</div>`).join("")}</div>`:""}
        ${r.etapes?.length?`<div style="margin-bottom:14px;"><div style="font-size:10px;color:${cat.color};font-family:monospace;text-transform:uppercase;margin-bottom:8px;">Étapes</div>${r.etapes.map((e,j)=>`<div style="display:flex;gap:8px;margin-bottom:5px;font-size:13px;"><span style="background:${cat.color};color:white;width:18px;height:18px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:10px;flex-shrink:0;">${j+1}</span><span>${e}</span></div>`).join("")}</div>`:""}
        ${r.infos_pratiques?`<div style="background:#f5f5f2;border-radius:8px;padding:12px 16px;display:flex;gap:24px;flex-wrap:wrap;font-size:12px;margin-bottom:12px;"><div>📍 ${r.infos_pratiques.lieu}</div><div>💰 <b>${r.infos_pratiques.cout}</b></div><div>⏱ ${r.infos_pratiques.delai}</div></div>`:""}
        ${r.conseil?`<div style="border-left:3px solid ${cat.color};padding:10px 12px;font-size:13px;color:#555;font-style:italic;border-radius:0 6px 6px 0;background:${cat.bg}33;">💡 ${r.conseil}</div>`:""}
      </div>`;
  }).join("");
  win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>eSenGuide — Export</title>
  <style>*{box-sizing:border-box}body{font-family:'Helvetica Neue',Arial,sans-serif;max-width:720px;margin:0 auto;padding:40px 24px;color:#1a1a1a;}@media print{@page{margin:15mm}.no-print{display:none}}</style></head><body>
  <div style="display:flex;align-items:center;gap:12px;margin-bottom:32px;padding-bottom:20px;border-bottom:2px solid #1D9E75;">
    <div style="width:36px;height:36px;background:#1D9E75;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:18px;">🇸🇳</div>
    <div><div style="font-size:20px;font-weight:700;">eSenGuide</div><div style="font-size:12px;color:#888;">Assistant administratif Sénégal · ${new Date().toLocaleDateString("fr-FR",{day:"2-digit",month:"long",year:"numeric"})}</div></div>
  </div>${rows}
  <div class="no-print" style="margin-top:32px;text-align:center;"><button onclick="window.print()" style="padding:10px 24px;background:#1D9E75;color:white;border:none;border-radius:8px;font-size:14px;cursor:pointer;">Enregistrer en PDF</button></div>
  <div style="margin-top:40px;padding-top:16px;border-top:1px solid #eee;text-align:center;font-size:11px;color:#bbb;">eSenGuide · Harouna MBAYE — Data Scientist</div>
  </body></html>`);
  win.document.close();
}

// ─── Points de chargement animés ──────────────────────────────────────────────
const TypingDots = memo(({ color = "#1D9E75" }) => (
  <span style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>
    {[0, 1, 2].map(i => (
      <span key={i} style={{
        width: 6, height: 6, borderRadius: "50%", background: color,
        display: "inline-block",
        animation: `dotBounce 1.2s ${i * 0.2}s ease-in-out infinite`,
      }} />
    ))}
  </span>
));

// ─── Squelette de chargement ──────────────────────────────────────────────────
const SkeletonLoader = memo(() => (
  <div style={{ padding: "22px 28px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
      <TypingDots />
      <span style={{ fontSize: 13, color: "#1D9E75", fontStyle: "italic" }}>
        eSenGuide réfléchit...
      </span>
    </div>
    {[88, 60, 76, 52, 68].map((w, i) => (
      <div key={i} style={{
        height: 12, borderRadius: 6,
        background: "var(--color-background-tertiary, #ebebeb)",
        width: `${w}%`, marginBottom: 10,
        animation: `shimmer 1.4s ${i * 0.1}s ease-in-out infinite`,
      }} />
    ))}
  </div>
));

// ─── Carte info pratique ──────────────────────────────────────────────────────
const InfoCard = memo(({ IconComp, label, value, accent }) => (
  <div style={{
    background: "var(--color-background-secondary, #f5f7f5)",
    borderRadius: 10, padding: "10px 14px",
    border: value && accent
      ? `1px solid ${accent}33`
      : "0.5px solid var(--color-border-tertiary, rgba(0,0,0,0.08))",
  }}>
    <div style={{
      display: "flex", alignItems: "center", gap: 5, marginBottom: 5,
      fontSize: 10, color: "var(--color-text-tertiary, #aaa)",
      textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "monospace",
    }}>
      <IconComp /> {label}
    </div>
    <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary, #1a1a1a)", lineHeight: 1.45 }}>
      {value || (
        <span style={{ color: "var(--color-text-tertiary, #bbb)", fontStyle: "italic", fontWeight: 400, fontSize: 12 }}>
          À vérifier auprès de l'administration
        </span>
      )}
    </div>
  </div>
));

// ─── En-tête de section ───────────────────────────────────────────────────────
const SectionHeader = memo(({ label, IconComp, color }) => (
  <div style={{
    display: "flex", alignItems: "center", gap: 6,
    fontSize: 11, color, fontFamily: "monospace",
    letterSpacing: "0.07em", textTransform: "uppercase",
    marginBottom: 10, fontWeight: 500,
  }}>
    {IconComp && <IconComp />} {label}
  </div>
));

// ─── Traduction des erreurs techniques en messages humains ────────────────────
function getFriendlyError(rawError = "") {
  const e = rawError.toLowerCase();

  // Quota Groq dépassé (429 / rate_limit)
  if (e.includes("429") || e.includes("rate limit") || e.includes("quota") || e.includes("503")) {
    return {
      emoji: "⏳",
      titre: "Forte demande en ce moment",
      message: "Notre assistant reçoit beaucoup de demandes simultanément. Réessayez dans quelques instants, ou consultez directement le portail officiel e-Sénégal.",
      action: "Accéder à e-Sénégal",
      actionUrl: "https://www.e-senegal.sn",
    };
  }

  // Pas de connexion réseau / serveur backend éteint
  if (e.includes("failed to fetch") || e.includes("networkerror") || e.includes("econnrefused") || e.includes("load failed")) {
    return {
      emoji: "🔌",
      titre: "Impossible de contacter le serveur",
      message: "Le service eSenGuide n'est pas accessible en ce moment. Vérifiez votre connexion internet, ou consultez directement Sénégal Services.",
      action: "Consulter Sénégal Services",
      actionUrl: "https://senegalservices.sn",
    };
  }

  // Timeout
  if (e.includes("timeout") || e.includes("aborted")) {
    return {
      emoji: "⌛",
      titre: "La réponse prend trop de temps",
      message: "La demande a pris trop de temps. Réessayez avec une question plus courte, ou consultez directement les ressources officielles.",
      action: "Voir les démarches officielles",
      actionUrl: "https://senegalservices.sn",
    };
  }

  // Erreur serveur générique (500)
  if (e.includes("500") || e.includes("internal server")) {
    return {
      emoji: "🔧",
      titre: "Erreur temporaire du service",
      message: "Une erreur technique est survenue. Nous travaillons à la résoudre. Réessayez dans quelques minutes.",
      action: "Accéder à e-Sénégal",
      actionUrl: "https://www.e-senegal.sn",
    };
  }

  // Erreur par défaut (catch-all)
  return {
    emoji: "💬",
    titre: "Réponse indisponible",
    message: "eSenGuide n'a pas pu répondre à cette question pour le moment. Consultez le portail officiel pour obtenir les informations souhaitées.",
    action: "Consulter le portail officiel",
    actionUrl: "https://senegalservices.sn",
  };
}

// ─── Carte de réponse IA ──────────────────────────────────────────────────────
const ResponseCard = memo(({ item }) => {
  const r = item.response;
  const cat = r ? (CATEGORY_CONFIG[r.categorie] || CATEGORY_CONFIG.autre) : null;

  if (item.loading) return <SkeletonLoader />;

  if (item.error) {
    // Traduit les erreurs techniques en messages compréhensibles
    const friendlyError = getFriendlyError(item.error);
    return (
      <div style={{ padding: "20px 26px" }}>
        <div style={{
          background: "#FFF8F0",
          border: "1px solid #F5C4B3",
          borderRadius: 12,
          padding: "16px 18px",
          display: "flex", gap: 12, alignItems: "flex-start",
        }}>
          <span style={{ fontSize: 22, flexShrink: 0 }}>{friendlyError.emoji}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#7B3F00", marginBottom: 6 }}>
              {friendlyError.titre}
            </div>
            <div style={{ fontSize: 13, color: "#8B5500", lineHeight: 1.65, marginBottom: 10 }}>
              {friendlyError.message}
            </div>
            {friendlyError.action && (
              <a
                href={friendlyError.actionUrl || "https://www.e-senegal.sn"}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  fontSize: 12, color: "#185FA5",
                  background: "#E6F1FB", padding: "6px 12px",
                  borderRadius: 20, textDecoration: "none", fontWeight: 500,
                }}
              >
                💻 {friendlyError.action}
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (!r) return null;

  return (
    <div style={{ padding: "22px 28px" }}>

        {/* Badge catégorie + branding + indicateur source */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{
              background: cat.bg, color: cat.color,
              fontSize: 11, padding: "4px 12px", borderRadius: 20,
              fontFamily: "monospace", letterSpacing: "0.04em", fontWeight: 500,
            }}>
              {cat.icon} {cat.label}
            </span>
            {/* Badge "Base locale" si réponse sans IA (backend éteint ou quota dépassé) */}
            {r._source === "kb_locale" && (
              <span style={{
                fontSize: 10, padding: "3px 8px", borderRadius: 20,
                background: "#FAEEDA", color: "#633806",
                fontFamily: "monospace", letterSpacing: "0.03em",
              }} title="Réponse issue de la base de données locale — sans IA">
                📦 base locale
              </span>
            )}
          </div>
          {/* Branding discret */}
          <span style={{
            fontSize: 10, color: "var(--color-text-tertiary, #c0c0c0)",
            fontFamily: "monospace", letterSpacing: "0.03em",
          }}>
            eSenGuide — assistant administratif Sénégal
          </span>
        </div>

      {/* Titre de la démarche */}
      <h3 style={{
        fontSize: 18, fontWeight: 700,
        color: "var(--color-text-primary, #1a1a1a)",
        margin: "0 0 14px", lineHeight: 1.3,
      }}>
        {r.titre}
      </h3>

      {/* Réponse principale avec accent visuel */}
      <p style={{
        fontSize: 14, lineHeight: 1.75,
        color: "var(--color-text-secondary, #555)",
        margin: "0 0 22px",
        padding: "14px 16px",
        background: "var(--color-background-secondary, #f9fcf9)",
        borderRadius: 10,
        borderLeft: `3px solid ${cat.color}`,
      }}>
        {r.reponse}
      </p>

      {/* Documents requis */}
      {r.documents?.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <SectionHeader label="Documents requis" IconComp={Icon.DocList} color={cat.color} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {r.documents.map((d, i) => (
              <div key={i} style={{
                display: "flex", gap: 10, alignItems: "flex-start",
                padding: "9px 12px",
                background: "var(--color-background-secondary, #f8f8f6)",
                borderRadius: 8, fontSize: 13, lineHeight: 1.5,
                color: "var(--color-text-primary, #1a1a1a)",
              }}>
                <span style={{
                  width: 20, height: 20, borderRadius: "50%",
                  background: `${cat.color}18`, color: cat.color,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 10, fontWeight: 700, flexShrink: 0, marginTop: 1,
                }}>{i + 1}</span>
                {d}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Étapes à suivre */}
      {r.etapes?.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <SectionHeader label="Étapes à suivre" IconComp={Icon.CheckList} color={cat.color} />
          <div style={{ display: "flex", flexDirection: "column", gap: 8, position: "relative" }}>
            {/* Ligne de connexion verticale */}
            {r.etapes.length > 1 && (
              <div style={{
                position: "absolute", left: 13, top: 26, bottom: 26,
                width: 2, background: `${cat.color}22`, borderRadius: 1,
              }} />
            )}
            {r.etapes.map((e, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span style={{
                  width: 26, height: 26, background: cat.color, color: "white",
                  borderRadius: "50%", fontSize: 11, fontFamily: "monospace", fontWeight: 600,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, zIndex: 1,
                }}>{i + 1}</span>
                <div style={{
                  flex: 1, fontSize: 13,
                  color: "var(--color-text-primary, #1a1a1a)",
                  lineHeight: 1.55, paddingTop: 5,
                }}>{e}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Infos pratiques — toujours affichées, "À vérifier" si absentes */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        gap: 8, marginBottom: 18,
      }}
        className="info-grid"
      >
        <InfoCard IconComp={Icon.MapPin}  label="Lieu"  value={r.infos_pratiques?.lieu}  accent={cat.color} />
        <InfoCard IconComp={Icon.Wallet}  label="Coût"  value={r.infos_pratiques?.cout}  accent={cat.color} />
        <InfoCard IconComp={Icon.Clock}   label="Délai" value={r.infos_pratiques?.delai} accent={cat.color} />
      </div>

      {/* Lien e-Sénégal */}
      {r.lien_esenegal && (
        <a
          href={r.lien_esenegal}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex", alignItems: "center", gap: 7,
            fontSize: 13, color: "#185FA5", textDecoration: "none",
            background: "#E6F1FB", padding: "8px 16px",
            borderRadius: 20, marginBottom: 16, fontWeight: 500,
          }}
          onMouseEnter={e => e.currentTarget.style.filter = "brightness(0.92)"}
          onMouseLeave={e => e.currentTarget.style.filter = "brightness(1)"}
        >
          💻 Faire la démarche sur e-Sénégal <Icon.Link />
        </a>
      )}

      {/* Conseil important */}
      {r.conseil && (
        <div style={{
          borderLeft: `3px solid ${cat.color}`,
          padding: "12px 14px",
          borderRadius: "0 8px 8px 0",
          background: `${cat.color}0d`,
          fontSize: 13,
          color: "var(--color-text-secondary, #555)",
          lineHeight: 1.65,
        }}>
          <div style={{
            fontWeight: 600, color: cat.color,
            fontSize: 10, textTransform: "uppercase",
            letterSpacing: "0.07em", marginBottom: 5,
            display: "flex", alignItems: "center", gap: 5,
          }}>
            <Icon.Warning /> Conseil important
          </div>
          {r.conseil}
        </div>
      )}
    </div>
  );
});

// ─── Composant App ────────────────────────────────────────────────────────────
export default function App() {
  const [input, setInput]             = useState("");
  const [history, setHistory]         = useState([]);
  const [loading, setLoading]         = useState(false);
  const [dark, setDark]               = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile]       = useState(false);

  const textareaRef = useRef(null);
  const bottomRef   = useRef(null);
  const abortRef    = useRef(null);

  // Couleurs thème
  const green  = "#1D9E75";
  const bg     = dark ? "#080e0b" : "#f3f7f4";
  const panel  = dark ? "#0f1610" : "#ffffff";
  const sidebar= dark ? "#0b1109" : "#f0f5f1";
  const border = dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)";
  const txt    = dark ? "#dceadc" : "#1a1a1a";
  const txt2   = dark ? "#537053" : "#6a8a6a";
  const txt3   = dark ? "#3a5a3a" : "#a0b8a0";

  // Détection mobile
  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) setSidebarOpen(false);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Sync background body
  useEffect(() => {
    document.body.style.background = bg;
    document.body.style.transition = "background 0.25s ease";
  }, [dark]);

  // Scroll auto vers le bas
  useEffect(() => {
    if (history.length > 0) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [history]);

  // Envoi de message — async/await propre avec AbortController
  const send = useCallback(async () => {
    const q = input.trim();
    if (!q || loading) return;

    abortRef.current?.abort();
    abortRef.current = new AbortController();

    const id = Date.now();
    const ts = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

    const apiHistory = history
      .filter(h => h.response)
      .slice(-4)
      .flatMap(h => [
        { role: "user", content: h.question },
        { role: "assistant", content: JSON.stringify(h.response) },
      ]);

    // Optimistic UI : affiche la question immédiatement
    setHistory(prev => [...prev, {
      id, question: q, timestamp: ts,
      response: null, loading: true, error: null,
    }]);
    setInput("");
    setLoading(true);

    try {
      // ── 1. Tentative sur le backend FastAPI ──────────────────────────────
      const res = await fetch("https://backend-rksl.onrender.com/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, history: apiHistory }),
        signal: abortRef.current.signal,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({ detail: `Erreur HTTP ${res.status}` }));
        throw new Error(errData.detail || `Erreur ${res.status}`);
      }

      const data = await res.json();
      setHistory(prev => prev.map(h =>
        h.id === id ? { ...h, response: data, loading: false } : h
      ));

    } catch (err) {
      if (err.name === "AbortError") return;

      // ── 2. Fallback : cherche dans la base de connaissance locale ────────
      // Fonctionne sans internet et sans backend
      const localResult = searchLocalKB(q);

      if (localResult) {
        // Réponse trouvée dans la KB locale → l'afficher directement
        setHistory(prev => prev.map(h =>
          h.id === id ? { ...h, response: localResult, loading: false } : h
        ));
      } else {
        // ── 3. Aucune réponse locale → afficher message convivial ──────────
        setHistory(prev => prev.map(h =>
          h.id === id ? { ...h, error: err.message, loading: false } : h
        ));
      }
    } finally {
      setLoading(false);
    }
  }, [input, loading, history]);

  const handleKey = useCallback(e => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) send();
  }, [send]);

  const deleteItem = useCallback(id => {
    setHistory(prev => prev.filter(h => h.id !== id));
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=DM+Mono:wght@300;400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { font-size: 16px; }
        body { font-family: 'Plus Jakarta Sans', sans-serif; -webkit-font-smoothing: antialiased; }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(29,158,117,0.28); border-radius: 2px; }

        @keyframes shimmer    { 0%,100%{opacity:0.3} 50%{opacity:0.75} }
        @keyframes fadeUp     { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
        @keyframes dotBounce  { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }
        @keyframes spin       { to{transform:rotate(360deg)} }
        @keyframes pulse      { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.65)} }
        @keyframes slideIn    { from{opacity:0;transform:translateX(-10px)} to{opacity:1;transform:translateX(0)} }
        @keyframes overlayIn  { from{opacity:0} to{opacity:1} }

        .btn-icon {
          background: none; cursor: pointer; font-family: inherit;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.15s, opacity 0.15s, transform 0.1s;
        }
        .btn-icon:hover  { opacity: 1 !important; background: rgba(29,158,117,0.08); }
        .btn-icon:active { transform: scale(0.95); }

        .sugg-btn {
          cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif;
          transition: all 0.16s ease;
        }
        .sugg-btn:hover {
          background: #e0f0e8 !important;
          border-color: #1D9E75 !important;
          color: #085041 !important;
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(29,158,117,0.15);
        }

        .hist-row { cursor: pointer; transition: background 0.12s ease; }
        .hist-row:hover { background: rgba(29,158,117,0.07) !important; }

        .send-btn { transition: all 0.18s ease; font-family: 'Plus Jakarta Sans', sans-serif; }
        .send-btn:hover:not(:disabled) { filter: brightness(1.08); transform: translateY(-1px); }
        .send-btn:active:not(:disabled) { transform: translateY(0) scale(0.97); }

        /* Mobile overlay */
        .mob-overlay {
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.42);
          z-index: 40;
          animation: overlayIn 0.2s ease;
        }
        /* Mobile sidebar */
        .sidebar-mob {
          position: fixed !important;
          top: 0; left: 0; bottom: 0;
          z-index: 50;
          box-shadow: 4px 0 24px rgba(0,0,0,0.18);
          animation: slideIn 0.22s ease;
        }
        /* Responsive infos */
        @media (max-width: 600px) {
          .info-grid  { grid-template-columns: 1fr !important; }
          .msg-bubble { max-width: 90% !important; }
          .hero-title { font-size: 22px !important; }
          .sugg-wrap  { justify-content: flex-start !important; overflow-x: auto; flex-wrap: nowrap !important; padding-bottom: 4px; }
          .sugg-btn   { white-space: nowrap; flex-shrink: 0; }
          .pdf-label  { display: none; }
          .send-label { display: none; }
          .hint-bar   { display: none; }
        }
        textarea:focus { outline: none; }
        button:focus-visible { outline: 2px solid #1D9E75; outline-offset: 2px; }
      `}</style>

      <div style={{ display: "flex", height: "100vh", background: bg, overflow: "hidden", color: txt }}>

        {/* Overlay mobile pour fermer sidebar */}
        {sidebarOpen && isMobile && (
          <div className="mob-overlay" onClick={() => setSidebarOpen(false)} aria-hidden />
        )}

        {/* ── SIDEBAR ──────────────────────────────────────────────────── */}
        {sidebarOpen && (
          <aside
            className={isMobile ? "sidebar-mob" : ""}
            style={{
              width: 252, flexShrink: 0,
              background: sidebar,
              borderRight: `0.5px solid ${border}`,
              display: "flex", flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {/* Logo */}
            <div style={{ padding: "18px 16px 14px", borderBottom: `0.5px solid ${border}`, flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 38, height: 38, background: green, borderRadius: 10,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 20, flexShrink: 0,
                    boxShadow: "0 2px 8px rgba(29,158,117,0.3)",
                  }}>🇸🇳</div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: txt, letterSpacing: "-0.3px" }}>
                      eSenGuide
                    </div>
                    <div style={{ fontSize: 10, color: txt2, fontFamily: "DM Mono", letterSpacing: "0.04em" }}>
                      assistant administratif
                    </div>
                  </div>
                </div>
                {isMobile && (
                  <button
                    className="btn-icon"
                    onClick={() => setSidebarOpen(false)}
                    style={{ border: `0.5px solid ${border}`, color: txt2, padding: "5px", borderRadius: 7, opacity: 0.7 }}
                    aria-label="Fermer"
                  >
                    <Icon.Close />
                  </button>
                )}
              </div>
            </div>

            {/* Historique */}
            <div style={{ flex: 1, overflowY: "auto", padding: "8px" }}>
              <div style={{
                fontSize: 10, color: txt3, fontFamily: "DM Mono",
                padding: "6px 8px 4px", letterSpacing: "0.08em", textTransform: "uppercase",
              }}>Historique</div>

              {history.length === 0 ? (
                <div style={{ padding: "10px 10px", fontSize: 12, color: txt3, fontStyle: "italic", lineHeight: 1.5 }}>
                  Vos questions apparaîtront ici
                </div>
              ) : (
                [...history].reverse().map(item => (
                  <div
                    key={item.id}
                    className="hist-row"
                    style={{
                      padding: "8px 10px", borderRadius: 8, marginBottom: 2,
                      display: "flex", alignItems: "center", gap: 6,
                    }}
                    onClick={() => {
                      document.getElementById(`msg-${item.id}`)?.scrollIntoView({ behavior: "smooth" });
                      if (isMobile) setSidebarOpen(false);
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontSize: 12, color: txt, fontWeight: 500,
                        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                        lineHeight: 1.4,
                      }}>{item.question}</div>
                      <div style={{ fontSize: 10, color: txt3, fontFamily: "DM Mono", marginTop: 2 }}>
                        {item.timestamp}
                        {item.loading && " · ⏳"}
                        {item.error && " · ⚠️"}
                      </div>
                    </div>
                    <button
                      onClick={e => { e.stopPropagation(); deleteItem(item.id); }}
                      className="btn-icon"
                      style={{ border: "none", color: txt3, padding: "3px", opacity: 0.45, borderRadius: 5, flexShrink: 0 }}
                      aria-label="Supprimer"
                    >
                      <Icon.Trash />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Ressources officielles */}
            <div style={{ padding: "10px 8px", borderTop: `0.5px solid ${border}`, flexShrink: 0 }}>
              <div style={{
                fontSize: 10, color: txt3, fontFamily: "DM Mono",
                padding: "0 8px 6px", letterSpacing: "0.08em", textTransform: "uppercase",
              }}>Ressources officielles</div>
              {[
                { label: "Portail e-Sénégal",      url: "https://www.e-senegal.sn" },
                { label: "Sénégal Services",        url: "https://senegalservices.sn" },
                { label: "APIX — Créer entreprise", url: "https://investinsenegal.sn" },
                { label: "Seninfogreffe (RCCM)",    url: "https://seninfogreffe.sn" },
              ].map(({ label, url }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hist-row"
                  style={{
                    display: "flex", alignItems: "center", gap: 7,
                    padding: "7px 10px", fontSize: 12, color: txt2,
                    textDecoration: "none", borderRadius: 7, marginBottom: 1,
                  }}
                >
                  <span style={{ fontSize: 13, flexShrink: 0 }}>🔗</span>
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>
                </a>
              ))}
            </div>
          </aside>
        )}

        {/* ── ZONE PRINCIPALE ─────────────────────────────────────────── */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", minWidth: 0 }}>

          {/* Header */}
          <header style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "11px 18px",
            background: panel, borderBottom: `0.5px solid ${border}`,
            flexShrink: 0, gap: 8,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
              <button
                className="btn-icon"
                onClick={() => setSidebarOpen(s => !s)}
                style={{ border: `0.5px solid ${border}`, color: txt2, padding: "7px", borderRadius: 8, opacity: 0.75 }}
                aria-label="Menu"
              >
                {sidebarOpen && !isMobile ? <Icon.Close /> : <Icon.Menu />}
              </button>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{
                  width: 8, height: 8, borderRadius: "50%", background: green, flexShrink: 0,
                  animation: loading ? "pulse 1.2s ease-in-out infinite" : "none",
                  boxShadow: loading ? `0 0 0 3px ${green}30` : "none",
                  transition: "box-shadow 0.3s",
                }} />
                <span style={{ fontFamily: "DM Mono", fontSize: 12, color: txt2, letterSpacing: "0.04em" }}>
                  {loading
                    ? <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <TypingDots /> <span>eSenGuide réfléchit...</span>
                      </span>
                    : "Prêt à vous aider"
                  }
                </span>
              </div>
            </div>

            <div style={{ display: "flex", gap: 8, flexShrink: 0, alignItems: "center" }}>
              {history.some(h => h.response) && (
                <button
                  className="btn-icon"
                  onClick={() => exportPDF(history)}
                  style={{ border: `0.5px solid ${border}`, color: txt2, padding: "7px 12px", borderRadius: 8, gap: 6, fontSize: 12, opacity: 0.75 }}
                  title="Exporter en PDF"
                >
                  <Icon.PDF />
                  <span className="pdf-label">Export PDF</span>
                </button>
              )}
              <button
                className="btn-icon"
                onClick={() => setDark(d => !d)}
                style={{ border: `0.5px solid ${border}`, color: txt2, padding: "7px", borderRadius: 8, opacity: 0.75 }}
                aria-label={dark ? "Mode clair" : "Mode sombre"}
              >
                {dark ? <Icon.Sun /> : <Icon.Moon />}
              </button>
            </div>
          </header>

          {/* Flux de messages */}
          <main style={{ flex: 1, overflowY: "auto", padding: "20px 16px" }}>

            {/* Écran d'accueil */}
            {history.length === 0 && (
              <div style={{ maxWidth: 620, margin: "28px auto 0", textAlign: "center", animation: "fadeUp 0.4s ease" }}>
                <div style={{
                  width: 68, height: 68, borderRadius: 18,
                  background: `${green}18`, border: `1.5px solid ${green}28`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 34, margin: "0 auto 20px",
                }}>🇸🇳</div>
                <h1 className="hero-title" style={{ fontSize: 26, fontWeight: 700, color: txt, marginBottom: 10, lineHeight: 1.25 }}>
                  Bienvenue sur <span style={{ color: green }}>eSenGuide</span>
                </h1>
                <p style={{ fontSize: 14, color: txt2, lineHeight: 1.75, marginBottom: 28 }}>
                  Votre guide pour toutes les démarches administratives au Sénégal.<br />
                  Posez votre question en <strong>français</strong> ou en <strong>wolof</strong>.
                </p>
                <div className="sugg-wrap" style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
                  {SUGGESTIONS.map(s => (
                    <button
                      key={s}
                      className="sugg-btn"
                      onClick={() => { setInput(s); textareaRef.current?.focus(); }}
                      style={{
                        fontSize: 13, padding: "8px 15px", borderRadius: 22,
                        border: `0.5px solid ${border}`,
                        background: dark ? "#111a11" : "#eef6ee",
                        color: txt2,
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Messages */}
            {history.map((item, idx) => (
              <div
                key={item.id}
                id={`msg-${item.id}`}
                style={{
                  maxWidth: 720, margin: "0 auto 22px",
                  animation: `fadeUp 0.3s ease both`,
                }}
              >
                {/* Question utilisateur */}
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 10 }}>
                  <div
                    className="msg-bubble"
                    style={{
                      background: green, color: "white",
                      borderRadius: "18px 18px 4px 18px",
                      padding: "12px 18px",
                      fontSize: 14, maxWidth: "78%", lineHeight: 1.65,
                      boxShadow: "0 2px 10px rgba(29,158,117,0.22)",
                    }}
                  >
                    {item.question}
                  </div>
                </div>

                {/* Réponse IA */}
                <div style={{
                  background: panel,
                  border: `0.5px solid ${border}`,
                  borderRadius: "4px 18px 18px 18px",
                  overflow: "hidden",
                  boxShadow: dark ? "none" : "0 1px 6px rgba(0,0,0,0.04)",
                }}>
                  <ResponseCard item={item} />
                </div>
              </div>
            ))}

            <div ref={bottomRef} style={{ height: 12 }} />
          </main>

          {/* Zone de saisie */}
          <div style={{
            padding: "12px 16px 14px",
            background: panel, borderTop: `0.5px solid ${border}`,
            flexShrink: 0,
          }}>
            <div style={{ maxWidth: 720, margin: "0 auto" }}>
              <div style={{
                border: `1.5px solid ${input.trim() ? green : border}`,
                borderRadius: 14,
                background: dark ? "#0d1410" : "#f8fdf8",
                overflow: "hidden",
                transition: "border-color 0.2s, box-shadow 0.2s",
                boxShadow: input.trim() ? `0 0 0 3px ${green}1a` : "none",
              }}>
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  disabled={loading}
                  placeholder="Posez votre question (ex: carte d'identité, casier judiciaire, créer une entreprise...)"
                  rows={2}
                  maxLength={600}
                  aria-label="Votre question administrative"
                  style={{
                    width: "100%", resize: "none",
                    padding: "14px 16px 6px",
                    fontSize: 14, background: "transparent",
                    color: txt, border: "none", outline: "none",
                    lineHeight: 1.65,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    opacity: loading ? 0.55 : 1,
                    transition: "opacity 0.2s",
                  }}
                />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px" }}>
                  <span className="hint-bar" style={{ fontFamily: "DM Mono", fontSize: 11, color: txt3 }}>
                    {input.length}/600 · Ctrl+↵ pour envoyer
                  </span>
                  <button
                    className="send-btn"
                    onClick={send}
                    disabled={!input.trim() || loading}
                    aria-label="Envoyer"
                    style={{
                      display: "flex", alignItems: "center", gap: 8,
                      padding: "10px 20px",
                      background: input.trim() && !loading ? green : (dark ? "#1a2e1a" : "#cde8d6"),
                      color: input.trim() && !loading ? "white" : txt3,
                      border: "none", borderRadius: 10,
                      fontSize: 13, fontWeight: 600,
                      cursor: input.trim() && !loading ? "pointer" : "not-allowed",
                      minWidth: 48, minHeight: 44,
                    }}
                  >
                    {loading ? (
                      <>
                        <span style={{
                          width: 14, height: 14,
                          border: "2px solid rgba(255,255,255,0.3)",
                          borderTopColor: "white",
                          borderRadius: "50%",
                          animation: "spin 0.7s linear infinite",
                          display: "inline-block",
                        }} />
                        <span className="send-label">Recherche...</span>
                      </>
                    ) : (
                      <>
                        <Icon.Send />
                        <span className="send-label">Envoyer</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ── Footer auteur ───────────────────────────────────────────── */}
          <footer style={{
            background: panel, borderTop: `0.5px solid ${border}`,
            padding: "7px 20px",
            display: "flex", alignItems: "center", justifyContent: "center",
            gap: 7, flexShrink: 0,
          }}>
            <span style={{ color: txt3 }}><Icon.Bot /></span>
            <span style={{
              fontSize: 11, color: txt3,
              fontFamily: "DM Mono", letterSpacing: "0.04em",
            }}>
              Développé par{" "}
              <a
                href="https://hanouna-mbaye.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  textDecoration: "none",
                  color: txt2,
                  fontWeight: 500
                }}
              >
                <strong>Harouna MBAYE</strong>
              </a>              {" "}—{" "}Data Scientist
            </span>
          </footer>
        </div>
      </div>
    </>
  );
}
