export type IntentPageKey
  = | 'iphone' | 'textCleanup' | 'privacyFeature' | 'allApps' | 'developers' | 'professionals'
    | 'appleComparison' | 'wisprComparison' | 'macGuide' | 'offlineGuide' | 'pricing' | 'security' | 'help' | 'changelog'

export interface IntentPage {
  eyebrow: string
  title: string
  description: string
  proofTitle: string
  proof: string[]
  demoTitle: string
  demoPlaceholder: string
  demoBrief: string
  faq: { question: string, answer: string }[]
  cta: { label: string, href: string }
  note?: string
  comparison?: { headers: string[], rows: string[][] }
  sources?: { label: string, href: string }[]
}

const macDownload = '/telecharger/'

export const intentPages: Record<IntentPageKey, IntentPage> = {
  iphone: {
    eyebrow: 'Dictée vocale sur iPhone', title: 'Entrevoix pour iPhone : la dictée mobile est en préparation.',
    description: 'Il n’existe pas encore d’application iPhone Entrevoix à télécharger. Cette page présente honnêtement le périmètre visé, sans transformer une intention de recherche mobile en promesse prématurée.',
    proofTitle: 'Ce qui est confirmé aujourd’hui', proof: ['La version disponible est une application macOS.', 'Le travail iPhone et iPad fait partie de la feuille de route, sans date de sortie annoncée.', 'Les fonctions, prix et règles de traitement des données mobiles ne sont pas encore arrêtés.'],
    demoTitle: 'Aperçu iPhone à venir', demoPlaceholder: 'Placeholder — capture de l’écran de dictée iPhone et de son insertion dans une application de messages.', demoBrief: 'À remplacer par une capture annotée du produit réellement testé, avec le statut réseau, la destination du texte et les autorisations demandées.',
    faq: [{ question: 'Puis-je installer Entrevoix sur iPhone ?', answer: 'Non. La version iPhone n’est pas disponible à ce jour.' }, { question: 'Aura-t-elle les mêmes options que le Mac ?', answer: 'Ce n’est pas confirmé. La parité dépendra des contraintes iOS et sera décrite avant toute publication.' }], cta: { label: 'Découvrir Entrevoix pour Mac', href: '/macos/' }, note: 'Dernière vérification : 28 août 2026. Cette page sera mise à jour lorsque le produit mobile sera réellement disponible.'
  },
  textCleanup: {
    eyebrow: 'Nettoyage du texte', title: 'Conservez votre idée, pas forcément tous ses « euh ».',
    description: 'Après la transcription, Entrevoix peut envoyer le texte à un fournisseur de nettoyage que vous choisissez. C’est une étape facultative : elle ne remplace pas silencieusement la transcription et le texte brut reste disponible si elle échoue.',
    proofTitle: 'Ce que le nettoyage peut faire — et ne fait pas', proof: ['Retirer des hésitations et structurer une ponctuation selon les instructions configurées.', 'Préserver le texte brut lorsqu’un nettoyage ne peut pas aboutir.', 'Ne pas garantir une reformulation parfaite : relisez les noms, chiffres et formulations importantes.'],
    demoTitle: 'Du brouillon parlé au texte relu', demoPlaceholder: 'Placeholder — comparaison avant/après dans l’application, avec le fournisseur de nettoyage sélectionné.', demoBrief: 'La future démonstration doit montrer une dictée avec hésitations, le texte brut, l’option activée, puis le résultat et le bouton de copie.',
    faq: [{ question: 'Le nettoyage est-il obligatoire ?', answer: 'Non. Vous pouvez livrer la transcription sans nettoyage.' }, { question: 'Mes mots sont-ils envoyés à un service ?', answer: 'Seulement si vous activez un fournisseur distant de nettoyage ; son endpoint reçoit alors le texte à nettoyer.' }], cta: { label: 'Télécharger pour tester le flux', href: macDownload }
  },
  privacyFeature: {
    eyebrow: 'Dictée privée et locale', title: 'Choisissez quand votre dictée reste sur le Mac.',
    description: 'Entrevoix n’a ni compte utilisateur ni backend qui réceptionne vos dictées. Apple Speech peut traiter la transcription localement ; un service distant ne reçoit du contenu que si vous configurez son endpoint.',
    proofTitle: 'Une frontière technique visible', proof: ['Les clés API sont conservées dans le Trousseau macOS.', 'L’audio temporaire est supprimé à la fin d’une transcription réussie, échouée ou annulée.', 'Les options Apple locales ne basculent pas automatiquement vers un modèle distant.'],
    demoTitle: 'Comprendre le trajet d’une dictée', demoPlaceholder: 'Placeholder — schéma de flux local / endpoint configuré, accompagné d’une capture des réglages de fournisseur.', demoBrief: 'À remplacer par une capture vérifiable qui distingue Apple Speech local, transcription distante et nettoyage distant.',
    faq: [{ question: 'Entrevoix possède-t-elle un serveur ?', answer: 'Non. L’application n’exploite pas de serveur Entrevoix pour relayer l’audio ou le texte.' }, { question: 'Peut-on dicter hors ligne ?', answer: 'Le parcours Apple Speech local peut rester sur l’appareil. Vérifiez sa disponibilité dans votre configuration macOS.' }], cta: { label: 'Lire la politique de confidentialité', href: '/confidentialite/' }
  },
  allApps: {
    eyebrow: 'Dictée dans les applications Mac', title: 'Dictez là où votre curseur est déjà posé.',
    description: 'Un raccourci global lance la dictée sans quitter Mail, Notes, un éditeur ou une messagerie. À la fin, vous choisissez la copie ou l’insertion dans l’application active lorsque l’autorisation Accessibilité le permet.',
    proofTitle: 'Pensé pour le contexte en cours', proof: ['Raccourci global en mode maintenir-pour-parler ou bascule.', 'Insertion automatique quand macOS et l’application cible le permettent.', 'Repli sûr vers le presse-papiers si l’insertion ne doit pas avoir lieu, notamment dans un champ sécurisé.'],
    demoTitle: 'Une même phrase, trois destinations', demoPlaceholder: 'Placeholder — montage de captures Mail, Notes et éditeur de code avec l’indicateur de dictée.', demoBrief: 'Chaque capture doit identifier l’application, l’état de l’autorisation Accessibilité et le résultat réellement inséré ou copié.',
    faq: [{ question: 'Cela fonctionne-t-il dans tous les champs ?', answer: 'L’insertion dépend de l’accessibilité exposée par l’application. Les champs sécurisés utilisent le presse-papiers.' }, { question: 'Faut-il donner l’accès Accessibilité ?', answer: 'Seulement pour l’insertion automatique. La copie reste possible sans cette autorisation.' }], cta: { label: 'Voir la dictée sur Mac', href: '/macos/' }
  },
  developers: {
    eyebrow: 'Dictée vocale pour développeurs', title: 'Dictez les intentions : prompts, tickets, documentation et messages de revue.',
    description: 'Entrevoix aide à poser un premier jet dans l’outil déjà ouvert. Utilisez-le pour expliquer un bug, préparer un prompt ou écrire une documentation, puis relisez le vocabulaire technique avant d’envoyer.',
    proofTitle: 'Un usage précis, pas un IDE vocal', proof: ['Insertion ou copie dans l’éditeur, le terminal, l’outil de tickets ou la messagerie.', 'Le nettoyage est optionnel ; il ne remplace pas une relecture de code, de commandes ou de secrets.', 'Les services distants restent un choix explicite : adaptez le fournisseur à la sensibilité du projet.'],
    demoTitle: 'D’un constat à un ticket lisible', demoPlaceholder: 'Placeholder — capture d’un ticket de bug dicté dans Linear ou GitHub, avec texte brut et texte relu.', demoBrief: 'La démonstration future doit exclure tout secret et montrer la relecture finale avant publication.',
    faq: [{ question: 'Puis-je dicter du code ?', answer: 'Vous pouvez dicter une intention, des commentaires et du texte dans un éditeur. Le résultat doit être relu et testé comme tout code écrit.' }, { question: 'Entrevoix connaît-elle mon projet ?', answer: 'Non. Elle ne lit pas votre dépôt ; la transcription dépend du fournisseur configuré.' }], cta: { label: 'Essayer sur Mac', href: macDownload }
  },
  professionals: {
    eyebrow: 'Dictée pour les communications professionnelles', title: 'Répondez, résumez, préparez — sans perdre le fil de votre travail.',
    description: 'Utilisez la dictée pour un e-mail, un compte rendu ou un message interne. Entrevoix vise le premier jet exploitable : vous vérifiez le ton, les personnes, les chiffres et les informations sensibles.',
    proofTitle: 'Un outil d’écriture, pas un pilote automatique', proof: ['Reste dans l’application où la communication est préparée.', 'Peut livrer du texte brut ou le faire nettoyer selon votre configuration.', 'Vous choisissez la destination distante éventuelle et le moment de l’utiliser.'],
    demoTitle: 'Préparer un compte rendu à relire', demoPlaceholder: 'Placeholder — capture d’un compte rendu de réunion dans un document, avec points d’action et zone de relecture.', demoBrief: 'À remplacer par une démonstration sans données clients, qui montre la relecture humaine avant l’envoi.',
    faq: [{ question: 'Puis-je utiliser Entrevoix avec des données sensibles ?', answer: 'Évaluez le fournisseur sélectionné et les règles de votre organisation. Avec un endpoint distant, le contenu lui est envoyé.' }, { question: 'Le texte est-il envoyé automatiquement ?', answer: 'Non. Entrevoix insère ou copie du texte ; l’envoi dans votre outil reste votre action.' }], cta: { label: 'Configurer Entrevoix sur Mac', href: macDownload }
  },
  appleComparison: {
    eyebrow: 'Comparatif — dictée Apple', title: 'Entrevoix ou Dictée Apple : deux niveaux de contrôle différents.',
    description: 'La Dictée Apple est intégrée à macOS et permet de saisir du texte là où vous pouvez taper. Entrevoix ajoute un choix de fournisseur, un nettoyage facultatif et des options explicites de livraison. Ce n’est pas un benchmark de précision.',
    proofTitle: 'Le bon choix dépend du besoin', proof: ['Choisissez Dictée Apple pour la fonction macOS intégrée et sa configuration système.', 'Choisissez Entrevoix si vous voulez choisir un endpoint de transcription ou séparer transcription et nettoyage.', 'Aucun des deux outils ne dispense de relire un texte important ; langues et comportements dépendent de macOS et de la configuration.'],
    demoTitle: 'Même phrase, configuration différente', demoPlaceholder: 'Placeholder — captures datées des réglages Dictée macOS et du choix de fournisseur Entrevoix.', demoBrief: 'À remplacer par deux séquences comparables, indiquant version de macOS, réglages actifs et toute connexion réseau utilisée.',
    faq: [{ question: 'La Dictée Apple peut-elle traiter sur l’appareil ?', answer: 'Apple indique dans les réglages si les entrées vocales et transcriptions sont traitées sur l’appareil. Vérifiez ce statut sur le Mac concerné.' }, { question: 'Entrevoix est-elle meilleure que la Dictée Apple ?', answer: 'Pas universellement. Elle propose surtout une configuration différente ; testez vos langues et votre vocabulaire dans des conditions comparables.' }], cta: { label: 'Tester Entrevoix sur Mac', href: macDownload }, note: 'Informations vérifiées le 28 août 2026. Les fonctions et disponibilités d’Apple peuvent évoluer selon macOS, la langue et la région.',
    comparison: { headers: ['Critère', 'Dictée Apple', 'Entrevoix'], rows: [['Déclenchement', 'Raccourci et réglages macOS', 'Raccourci global configurable'], ['Traitement', 'À vérifier dans les réglages du Mac', 'Apple Speech local ou endpoint configuré'], ['Nettoyage', 'Ponctuation et fonctions macOS selon configuration', 'Étape facultative, texte brut conservé si échec'], ['Prix', 'Inclus avec macOS', 'Application MIT ; fournisseurs éventuels à leur propre tarif']] }, sources: [{ label: 'Apple — Dicter des messages et des documents sur Mac', href: 'https://support.apple.com/guide/mac-help/use-dictation-mh40584/26/mac/26' }]
  },
  wisprComparison: {
    eyebrow: 'Comparatif — Wispr Flow', title: 'Entrevoix ou Wispr Flow : comparez la configuration, pas des promesses vagues.',
    description: 'Wispr Flow est un service de dictée multi-plateforme avec compte et offres gratuites ou payantes. Entrevoix est aujourd’hui une application macOS open source, sans compte Entrevoix, où vous choisissez le fournisseur de transcription et de nettoyage.',
    proofTitle: 'Des périmètres réellement différents', proof: ['Wispr Flow annonce Mac, Windows, iOS et Android ; Entrevoix ne livre aujourd’hui que macOS.', 'Wispr Flow propose personnalisation, réunions et offres payantes ; Entrevoix se concentre sur la dictée configurable.', 'Entrevoix ne peut pas offrir les fonctions mobiles, de compte ou de collaboration de Wispr Flow à ce stade.'],
    demoTitle: 'Comparer des flux reproductibles', demoPlaceholder: 'Placeholder — tableau de protocole de test : version, langue, application cible, réseau, phrase et date.', demoBrief: 'Ne pas publier de score sans protocole. Une comparaison doit publier versions, réglages, échantillons et limites de l’essai.',
    faq: [{ question: 'Wispr Flow est-il disponible sur iPhone ?', answer: 'Oui, selon sa documentation et sa page de téléchargement au 28 août 2026. Entrevoix pour iPhone n’est pas encore disponible.' }, { question: 'Quel est le tarif de Wispr Flow ?', answer: 'Sa page tarifaire est la source de référence. Elle affichait une formule gratuite et une formule Pro à 15 $US par utilisateur et par mois lors de notre vérification ; vérifiez avant de décider.' }], cta: { label: 'Voir ce qu’Entrevoix offre sur Mac', href: '/macos/' }, note: 'Informations vérifiées le 28 août 2026. Les tarifs, fonctions et disponibilités de Wispr Flow évoluent ; consultez les sources officielles avant tout achat.',
    comparison: { headers: ['Critère', 'Wispr Flow', 'Entrevoix'], rows: [['Plateformes annoncées', 'Mac, Windows, iOS, Android', 'macOS uniquement à ce jour'], ['Compte', 'Compte requis pour le service', 'Pas de compte Entrevoix'], ['Tarification publiée', 'Gratuit ; Pro affiché à 15 $US/mois/utilisateur', 'Licence MIT ; coûts éventuels du fournisseur choisi'], ['Fournisseur de transcription', 'Service intégré', 'Apple Speech local ou endpoint compatible configuré']] }, sources: [{ label: 'Wispr Flow — tarifs', href: 'https://wisprflow.ai/pricing' }, { label: 'Wispr Flow — fonctionnement et plateformes', href: 'https://docs.wisprflow.ai/articles/2772472373-what-is-flow' }, { label: 'Wispr Flow — téléchargement', href: 'https://wisprflow.ai/downloads' }]
  },
  macGuide: {
    eyebrow: 'Guide de la dictée vocale sur Mac', title: 'Bien démarrer la dictée vocale sur Mac, sans masquer les choix importants.',
    description: 'Une dictée utile se prépare : microphone, raccourci, langue, destination du texte et traitement des données. Ce guide sépare la dictée intégrée de macOS et une application configurable comme Entrevoix.',
    proofTitle: 'Les quatre questions à se poser', proof: ['Où le texte doit-il apparaître : champ actif, presse-papiers ou note ?', 'Le traitement doit-il rester local ou un fournisseur distant est-il acceptable ?', 'Faut-il du texte brut, ou un nettoyage explicitement configuré ?', 'Quelles erreurs doivent toujours être relues : noms, chiffres, commandes et informations sensibles ?'],
    demoTitle: 'Checklist de premier essai', demoPlaceholder: 'Placeholder — capture d’un parcours de configuration Mac en quatre étapes avec autorisations visibles.', demoBrief: 'La démonstration finale doit être mise à jour à chaque changement d’interface macOS et préciser les versions testées.',
    faq: [{ question: 'Quelle différence entre dictée et transcription ?', answer: 'La dictée vise à placer votre parole dans un champ de texte pendant le travail. La transcription peut aussi désigner un enregistrement déjà existant.' }, { question: 'Comment améliorer la précision ?', answer: 'Réduisez le bruit, choisissez la bonne langue, articulez les noms importants et relisez. Aucun outil ne garantit zéro erreur.' }], cta: { label: 'Découvrir la dictée Entrevoix', href: '/macos/' }
  },
  offlineGuide: {
    eyebrow: 'Guide — dictée hors ligne', title: 'Dictée hors ligne : vérifiez le modèle et le trajet des données, pas seulement une étiquette.',
    description: '« Hors ligne » peut désigner des choses différentes. Pour Entrevoix, Apple Speech est l’option locale ; les fournisseurs compatibles OpenAI et le nettoyage distant nécessitent un endpoint choisi par vous.',
    proofTitle: 'Un test simple à documenter', proof: ['Sélectionnez l’option Apple Speech locale dans Entrevoix.', 'Désactivez le réseau dans un environnement de test et faites une dictée non sensible.', 'Vérifiez résultat, erreurs et documentation du système avant d’en déduire une règle pour votre organisation.'],
    demoTitle: 'Validation locale à venir', demoPlaceholder: 'Placeholder — capture du fournisseur Apple Speech sélectionné et d’un test avec réseau désactivé.', demoBrief: 'La capture future doit expliciter la version de macOS et éviter toute affirmation générale de disponibilité selon les langues.',
    faq: [{ question: 'Entrevoix fonctionne-t-elle toujours hors ligne ?', answer: 'Non. Cela dépend du fournisseur sélectionné. Les endpoints distants demandent une connexion.' }, { question: 'Le nettoyage reste-t-il local ?', answer: 'Pas avec un fournisseur distant. Le nettoyage est une étape séparée dont la destination est configurée explicitement.' }], cta: { label: 'Voir les options de confidentialité', href: '/fonctionnalites/confidentialite/' }
  },
  pricing: {
    eyebrow: 'Tarifs', title: 'Entrevoix est distribuée sous licence MIT. Vos fournisseurs peuvent facturer leur usage.',
    description: 'Il n’y a pas d’abonnement Entrevoix ni de compte Entrevoix. Si vous utilisez Apple Speech local, vous évitez un fournisseur de transcription distant. Si vous configurez un endpoint ou un nettoyage distant, ses tarifs et conditions s’appliquent.',
    proofTitle: 'Ce que le prix inclut — et ce qu’il n’inclut pas', proof: ['Application Entrevoix : 0 €, distribuée sous licence MIT via GitHub.', 'Transcription Apple locale : dépend de la disponibilité de macOS, pas d’un abonnement Entrevoix.', 'Fournisseurs distants : coût, limites et règles propres au fournisseur choisi.'],
    demoTitle: 'Calculateur de coût à venir', demoPlaceholder: 'Placeholder — simulateur fondé sur le tarif officiel d’un fournisseur sélectionné et un volume de minutes renseigné.', demoBrief: 'Ne pas afficher d’estimation avant de pouvoir lier le tarif, la date et les hypothèses de calcul.',
    faq: [{ question: 'Existe-t-il un essai Entrevoix ?', answer: 'L’application est distribuée gratuitement sous licence MIT ; il n’y a donc pas d’essai ou de carte bancaire Entrevoix.' }, { question: 'Pourquoi un coût peut-il apparaître ?', answer: 'Parce qu’un fournisseur de transcription ou de nettoyage distant peut facturer ses API.' }], cta: { label: 'Télécharger Entrevoix pour Mac', href: macDownload }
  },
  security: {
    eyebrow: 'Sécurité', title: 'La sécurité dépend du chemin choisi pour votre dictée.',
    description: 'Entrevoix réduit son propre périmètre : pas de compte et pas de serveur de relais. Les clés sont stockées dans le Trousseau macOS, l’audio temporaire est supprimé et les endpoints distants sont choisis par l’utilisateur.',
    proofTitle: 'Mesures et limites', proof: ['Clés API dans le Trousseau macOS, plutôt que dans les journaux ou préférences lisibles.', 'Nettoyage des fichiers audio temporaires après succès, échec ou annulation.', 'Les redirections inter-origines sont rejetées pour éviter d’envoyer un en-tête d’autorisation à une autre origine.', 'Un endpoint tiers reste sous sa propre responsabilité de sécurité, rétention et conformité.'],
    demoTitle: 'Schéma d’architecture à venir', demoPlaceholder: 'Placeholder — diagramme technique de l’enregistrement temporaire, du fournisseur sélectionné, du nettoyage facultatif et de la livraison.', demoBrief: 'Le schéma doit être révisé avec chaque version et distinguer garanties du produit et celles d’un fournisseur tiers.',
    faq: [{ question: 'Puis-je utiliser un endpoint interne ?', answer: 'Vous pouvez configurer un endpoint compatible selon les capacités de l’application. Validez sa sécurité et son exploitation avec votre équipe.' }, { question: 'Entrevoix est-elle certifiée ?', answer: 'Aucune certification de conformité n’est revendiquée ici. Évaluez les exigences applicables à votre organisation.' }], cta: { label: 'Lire la confidentialité accessible', href: '/confidentialite/' }
  },
  help: {
    eyebrow: 'Aide', title: 'Résoudre les premiers blocages de dictée sur Mac.',
    description: 'La plupart des problèmes viennent d’une autorisation, du raccourci, de la configuration du fournisseur ou de l’insertion dans l’application active. Commencez avec une phrase non sensible et un test de connexion.',
    proofTitle: 'Diagnostic rapide', proof: ['Vérifiez l’autorisation Microphone dans les réglages macOS.', 'Pour l’insertion automatique, vérifiez Accessibilité ; sinon, récupérez le texte dans le presse-papiers.', 'Vérifiez fournisseur, endpoint et clé avec le test de connexion intégré.', 'Essayez d’abord dans un champ non sécurisé et relisez les journaux en mémoire si nécessaire.'],
    demoTitle: 'Guide de dépannage visuel à venir', demoPlaceholder: 'Placeholder — captures de chaque écran d’autorisation et du test de connexion, avec états succès/erreur.', demoBrief: 'Les captures futures doivent être accompagnées de texte alternatif et ne jamais contenir de clé API ou de dictée personnelle.',
    faq: [{ question: 'Pourquoi le texte ne s’insère-t-il pas ?', answer: 'L’application cible peut ne pas exposer le champ à Accessibilité, l’autorisation peut manquer ou le champ peut être sécurisé. Le texte est alors copié.' }, { question: 'Pourquoi la transcription échoue-t-elle ?', answer: 'Vérifiez le microphone, le réseau si vous utilisez un service distant, puis les réglages et identifiants du fournisseur.' }], cta: { label: 'Télécharger et effectuer le premier test', href: macDownload }
  },
  changelog: {
    eyebrow: 'Changelog', title: 'Les évolutions d’Entrevoix, vérifiables dans les releases.',
    description: 'Les notes de version sont publiées avec les versions GitHub. Elles constituent la source de preuve pour les fonctions livrées : cette page ne doit pas anticiper une fonctionnalité ni gonfler une feuille de route.',
    proofTitle: 'Comment lire les évolutions', proof: ['Consultez la release associée pour version, date et fichiers distribués.', 'Distinguez une fonctionnalité livrée d’une idée en développement.', 'Avant une mise à jour, lisez les notes et gardez une configuration de fournisseur vérifiable.'],
    demoTitle: 'Chronologie des versions à venir', demoPlaceholder: 'Placeholder — chronologie alimentée par les releases GitHub, avec version, date et lien source.', demoBrief: 'À automatiser uniquement lorsque les données de release et leurs dates sont vérifiées ; ne pas inventer d’activité.',
    faq: [{ question: 'Où trouver la dernière version ?', answer: 'Sur la page GitHub Releases du projet macOS.' }, { question: 'Comment signaler un problème ?', answer: 'Ouvrez une issue sur le dépôt GitHub avec version, macOS, fournisseur et étapes de reproduction sans données sensibles.' }], cta: { label: 'Voir les releases GitHub', href: 'https://github.com/entrevoix-app/entrevoix-macos/releases' }, sources: [{ label: 'Entrevoix — releases GitHub', href: 'https://github.com/entrevoix-app/entrevoix-macos/releases' }]
  }
}
