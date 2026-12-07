export type ServiceOptionId =
  | 'Serramenti e finestre'
  | 'Lamelle a pacco'
  | 'Porte blindate e tagliafuoco'
  | 'Parapetti e ringhiere in vetro'
  | 'Tende da sole e tende zip'
  | 'Pergole e lamelle'
  | 'Zanzariere'
  | 'Altro / più interventi';

export interface ServiceItem {
  id: ServiceOptionId;
  title: string;
  shortLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  details: string[];
  idealFor: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  homeownerNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SERVICE_OPTIONS: ServiceOptionId[] = [
  'Serramenti e finestre',
  'Lamelle a pacco',
  'Porte blindate e tagliafuoco',
  'Parapetti e ringhiere in vetro',
  'Tende da sole e tende zip',
  'Pergole e lamelle',
  'Zanzariere',
  'Altro / più interventi',
];

export const HERO_IMAGE = '/assets/aistudio/hero_55f0a1fa.webp';
export const CRAFTSMAN_IMAGE = '/assets/aistudio/craftsman_17c1613a.webp';

export const SERVICES: ServiceItem[] = [
  {
    id: 'Serramenti e finestre',
    title: 'Finestre, serramenti e persiane ad alto isolamento',
    shortLabel: 'Serramenti e finestre',
    summary:
      'Finestre, portefinestre e persiane su misura in PVC, alluminio a taglio termico o legno-alluminio per tagliare i costi di riscaldamento, eliminare gli spifferi e migliorare il comfort acustico in casa.',
    image: '/assets/aistudio/service_persiane_19b577a6.webp',
    imageAlt:
      'Finestre e persiane su misura ad alto isolamento su casa in pietra a Lugano, Canton Ticino',
    details: [
      'Tripli vetri basso emissivi conformi agli standard svizzeri per risparmio energetico e accesso a incentivi cantonali ove applicabile',
      'Abbattimento acustico certificato contro il traffico urbano e ferramenta antieffrazione RC2',
      'Posa pulita senza opere murarie invasive e smaltimento certificato dei vecchi infissi e persiane',
    ],
    idealFor:
      'Case unifamiliari, appartamenti in ristrutturazione e stabili a Lugano, Bellinzona, Locarno e Mendrisiotto.',
  },
  {
    id: 'Lamelle a pacco',
    title: 'Lamelle a pacco e frangisole orientabili',
    shortLabel: 'Lamelle a pacco',
    summary:
      'Tende a lamelle impacchettabili in alluminio su misura per finestre e grandi vetrate: moduli la luce naturale con precisione, blocchi il surriscaldamento estivo e aumenti privacy e isolamento.',
    image: 'data:,',
    imageAlt:
      'Installazione lamelle a pacco motorizzate e frangisole in alluminio a Lugano e Bellinzona, Canton Ticino',
    details: [
      'Lamelle profilate o oscuranti con guarnizione silenziatrice antirumore contro vento e intemperie',
      'Guide laterali a vista o da incasso con sollevamento rinforzato e sistema antisollevamento',
      'Motorizzazione silenziosa con interruttore, domotica o sensori sole-vento per massimo risparmio energetico',
    ],
    idealFor:
      'Abitazioni moderne, appartamenti, facciate esposte al sole e ristrutturazioni in tutto il Canton Ticino.',
  },
  {
    id: 'Porte blindate e tagliafuoco',
    title: 'Porte blindate e tagliafuoco certificate',
    shortLabel: 'Porte blindate e tagliafuoco',
    summary:
      'Porte d’ingresso antieffrazione ad alta tenuta termica e chiusure tagliafuoco certificate per proteggere la tua famiglia, migliorare l’isolamento del vano scale e mettere a norma garage e locali tecnici.',
    image: '/assets/aistudio/porte_blindate_3f37ea34.webp',
    imageAlt: 'Installazione porte blindate di sicurezza e tagliafuoco EI30 EI60 in Canton Ticino',
    details: [
      'Classi di sicurezza RC3/RC4 con cilindro europeo protetto per ingressi indipendenti e appartamenti',
      'Porte tagliafuoco certificate EI30 ed EI60 secondo le normative antincendio svizzere',
      'Pannelli esterni personalizzabili in legno, alluminio o vetro per integrarsi con la facciata',
    ],
    idealFor: 'Ingressi principali, accessi da autorimessa, cantine, locali caldaia e vani scala.',
  },
  {
    id: 'Parapetti e ringhiere in vetro',
    title: 'Parapetti e ringhiere in vetro di sicurezza',
    shortLabel: 'Parapetti e ringhiere',
    summary:
      'Parapetti in vetro stratificato e temperato conformi alle norme SIA svizzere per balconi, terrazze panoramiche e scale interne, con massima luminosità e zero manutenzione.',
    image: '/assets/aistudio/parapetti_33806d2c.webp',
    imageAlt: 'Posa parapetti e ringhiere in vetro stratificato per balconi a Locarno e Lugano, Ticino',
    details: [
      'Vetro stratificato temperato ad alta portata, resistente a urti e sbalzi termici alpini',
      'Profili minimali in alluminio anodizzato a incasso o fissaggio puntuale con borchie inox',
      'Dimensionamento e collaudo conformi alle severe norme di sicurezza SIA in Svizzera',
    ],
    idealFor: 'Balconi panoramici, terrazze vista lago, attici, scale moderne e soppalchi.',
  },
  {
    id: 'Tende da sole e tende zip',
    title: 'Tende da sole e tende zip antivento',
    shortLabel: 'Tende da sole e zip',
    summary:
      'Schermature solari su misura a bracci estensibili, a cassonetto integrale o verticali zip antivento per rinfrescare naturalmente gli ambienti e ridurre l’uso del climatizzatore d’estate.',
    image: '/assets/aistudio/service_tende_645cad81.webp',
    imageAlt:
      'Installazione tenda da sole a cassonetto motorizzata su terrazza a Bellinzona, Canton Ticino',
    details: [
      'Tessuti tecnici anti-UV e idrorepellenti con cassonetto protettivo per resistere tutto l’anno',
      'Guide laterali con sistema zip antivento ideali per grandi vetrate e zone esposte sul lago',
      'Motorizzazione Somfy silenziosa con telecomando, app o sensore automatico sole-vento',
    ],
    idealFor: 'Balconi esposti a sud, grandi vetrate e terrazze tra Mendrisio, Chiasso e Locarno.',
  },
  {
    id: 'Pergole e lamelle',
    title: 'Pergole bioclimatiche e coperture a lamelle',
    shortLabel: 'Pergole e lamelle',
    summary:
      'Pergole in alluminio con lamelle orientabili motorizzate per vivere il giardino o il terrazzo 10 mesi l’anno, con protezione da sole, pioggia e vento e valore aggiunto per l’immobile.',
    image: '/assets/aistudio/service_pergole_9083462e.webp',
    imageAlt:
      'Montaggio pergola bioclimatica in alluminio con lamelle orientabili a Mendrisio, Canton Ticino',
    details: [
      'Lamelle orientabili fino a 135° per modulare ombra, ventilazione naturale e tenuta alla pioggia',
      'Drenaggio dell’acqua piovana invisibile integrato direttamente nei pilastri portanti',
      'Predisposizione per vetrate panoramiche scorrevoli, tende zip e illuminazione LED integrata',
    ],
    idealFor: 'Giardini privati, patii e terrazzi abitabili in tutto il Canton Ticino.',
  },
  {
    id: 'Zanzariere',
    title: 'Zanzariere su misura antipolline e ad alta trasparenza',
    shortLabel: 'Zanzariere',
    summary:
      'Zanzariere plissettate, a rullo o a telaio fisso realizzate al millimetro per dormire con le finestre aperte in estate, bloccando zanzare, cimici e pollini senza togliere luce.',
    image: '/assets/aistudio/zanzariera_23f08b58.webp',
    imageAlt: 'Installazione zanzariere plissettate su misura per portefinestre in Canton Ticino',
    details: [
      'Modelli plissettati con guida a pavimento ribassata da 4 mm anti-inciampo per portefinestre',
      'Reti ad alta visibilità o certificate antipolline per proteggere chi soffre di allergie',
      'Telai in alluminio verniciato esattamente nella tinta RAL dei tuoi serramenti esistenti',
    ],
    idealFor: 'Camere da letto, soggiorni e abitazioni vicino a laghi, boschi e zone verdi.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Richiesta rapida in 60 secondi',
    subtitle: 'Selezioni l’intervento e il tuo Comune in Ticino',
    description:
      'Indichi il tipo di lavoro e il tuo NPA in Canton Ticino. Il portale abbina subito la tua richiesta a un installatore locale qualificato e specializzato nella tua zona, senza costi né vincoli.',
    deliverables: [
      'Selezione mirata di un’azienda o artigiano attivo nella tua regione ticinese',
      'Nessun call center invadente: vieni contattato solo per il tuo progetto',
      'Servizio 100% gratuito e senza alcun impegno contrattuale',
    ],
    homeownerNote: 'Non ti servono misure precise o planimetrie: bastano poche note indicative.',
  },
  {
    number: '02',
    title: 'Sopralluogo gratuito e preventivo entro 24h',
    subtitle: 'Valutazione tecnica diretta con lo specialista della tua zona',
    description:
      'Entro 24 ore lavorative vieni ricontattato per fissare un sopralluogo gratuito a domicilio. Il tecnico rileva le misure reali, verifica isolamenti e fissaggi, e ti consegna un preventivo scritto chiaro in CHF.',
    deliverables: [
      'Rilievo misure professionale e verifica di ponti termici, cassonetti e ancoraggi',
      'Consulenza su materiali, vetri isolanti e possibili incentivi energetici cantonali',
      'Preventivo trasparente voce per voce, senza costi nascosti né sorprese',
    ],
    homeownerNote: 'Valuti comodamente prezzi, tempi e campioni di finitura prima di decidere.',
  },
  {
    number: '03',
    title: 'Posa a regola d’arte e garanzia svizzera',
    subtitle: 'Installazione pulita, collaudo e smaltimento vecchi infissi',
    description:
      'Se l’offerta ti convince, confermi l’incarico in piena libertà. L’installatore locale scelto si occupa della produzione su misura, del montaggio rapido e pulito, del ritiro dei vecchi serramenti e della garanzia svizzera.',
    deliverables: [
      'Montaggio eseguito da posatori qualificati senza opere murarie invasive',
      'Smaltimento certificato dei vecchi telai, persiane o schermature su richiesta',
      'Garanzia svizzera su prodotti, guarnizioni, motorizzazioni e posa in opera',
    ],
    homeownerNote: 'Paghi solo se e quando approvi il preventivo scritto dell’installatore.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'costo-sopralluogo',
    question: 'La richiesta di preventivo e il sopralluogo in Ticino sono davvero gratuiti?',
    answer:
      'Sì, inviare la richiesta tramite Preventivi Casa Ticino è 100% gratuito e senza impegno. L’installatore locale ti contatta entro 24 ore lavorative per valutare il lavoro, effettuare il sopralluogo tecnico e rilasciarti un preventivo scritto in CHF prima che tu prenda qualsiasi decisione.',
  },
  {
    id: 'incentivi-cantonali',
    question: 'Ci sono incentivi cantonali o detrazioni fiscali per cambiare le finestre in Ticino?',
    answer:
      'In Canton Ticino, gli interventi di risanamento energetico dell’involucro edilizio (come la sostituzione di vecchi serramenti con finestre a triplo vetro ad alte prestazioni termiche) possono beneficiare di contributi cantonali tramite il Programma Edifici, ove applicabile secondo i requisiti vigenti e il valore Uw raggiunto, oltre alla deducibilità fiscale delle spese di manutenzione e risparmio energetico. Durante il sopralluogo gli installatori partner ti forniscono le schede tecniche necessarie.',
  },
  {
    id: 'tempi-posa-smaltimento',
    question: 'Quanto tempo serve per la posa e chi gestisce lo smaltimento dei vecchi infissi?',
    answer:
      'Dopo la conferma dell’ordine, i tempi medi di produzione su misura variano generalmente tra 4 e 7 settimane, mentre la posa in un appartamento o casa unifamiliare richiede di solito 1 o 2 giorni lavorativi. Nella maggior parte dei casi gli installatori includono nel preventivo il ritiro e lo smaltimento ecologico dei vecchi serramenti e persiane.',
  },
  {
    id: 'opere-murarie',
    question: 'Per sostituire finestre o porte blindate servono opere murarie invasive?',
    answer:
      'No nella maggior parte delle ristrutturazioni: i posatori qualificati in Ticino utilizzano tecniche di montaggio su telaio esistente o sostituzione rapida con minima polvere e senza rompere l’intonaco o le piastrelle. Eventuali adattamenti vengono sempre segnalati e quotati con chiarezza già al sopralluogo.',
  },
  {
    id: 'garanzia-svizzera',
    question: 'Che tipo di garanzia viene offerta su serramenti, pergole e montaggio?',
    answer:
      'Tutti i lavori eseguiti dagli installatori partner in Ticino sono coperti dalla garanzia svizzera secondo il Codice delle Obbligazioni e le norme SIA applicabili, oltre alle garanzie del produttore su profili, tenuta dei vetri camera, ferramenta e motorizzazioni per tende e pergole.',
  },
  {
    id: 'permessi-pergole',
    question: 'Servono permessi comunali in Ticino per tende da sole, pergole o parapetti?',
    answer:
      'Dipende dal regolamento edilizio del singolo Comune ticinese, soprattutto nei nuclei storici o in caso di sporgenze fisse su facciata. Già in fase di sopralluogo l’installatore locale verifica l’eventuale necessità di notifica comunale o domanda di costruzione per evitarti sanzioni o ritardi.',
  },
  {
    id: 'chi-esegue-lavori',
    question: 'Chi esegue i lavori e quali zone del Canton Ticino sono coperte?',
    answer:
      'Questo portale ti mette in contatto diretto con aziende e installatori partner indipendenti qualificati e attivi in tutto il Canton Ticino: Lugano e Luganese, Bellinzona e Tre Valli, Locarno e Ascona, Mendrisio, Chiasso e tutto il Mendrisiotto. Non ci sono intermediari opachi in cantiere: tratti e contrattualizzi direttamente con l’artigiano locale.',
  },
];
