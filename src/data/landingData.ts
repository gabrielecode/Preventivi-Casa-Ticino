export type ServiceOptionId =
  | 'Serramenti e finestre'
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
  'Porte blindate e tagliafuoco',
  'Parapetti e ringhiere in vetro',
  'Tende da sole e tende zip',
  'Pergole e lamelle',
  'Zanzariere',
  'Altro / più interventi',
];

export const HERO_IMAGE = '/src/assets/images/hero_ticino_villa_1796390995844.jpg';
export const CRAFTSMAN_IMAGE = '/src/assets/images/craftsman_measurement_1796390995668.jpg';

export const SERVICES: ServiceItem[] = [
  {
    id: 'Serramenti e finestre',
    title: 'Serramenti e finestre ad alto isolamento',
    shortLabel: 'Serramenti e finestre',
    summary:
      'Finestre e portefinestre su misura in PVC, alluminio a taglio termico o legno-alluminio con vetri basso emissivi per isolamento termico e acustico.',
    image: '/src/assets/images/service_finestre_1796390996217.jpg',
    imageAlt: 'Dettaglio di una finestra moderna con triplo vetro e maniglia spazzolata su muro chiaro',
    details: [
      'Guarnizioni perimetrali multiple contro spifferi, pioggia battente e rumore stradale',
      'Ferramenta antieffrazione con punti di chiusura perimetrali e anta a ribalta',
      'Sostituzione curata da installatori partner con smaltimento dei vecchi telai su richiesta',
    ],
    idealFor: 'Case unifamiliari, appartamenti in ristrutturazione e ville sul lago o in collina.',
  },
  {
    id: 'Porte blindate e tagliafuoco',
    title: 'Porte blindate e tagliafuoco',
    shortLabel: 'Porte blindate e tagliafuoco',
    summary:
      'Porte d’ingresso antieffrazione e chiusure tagliafuoco per abitazioni private, vani scala, autorimesse e locali tecnici.',
    image: 'data:,',
    imageAlt: 'Porte blindate e tagliafuoco su misura',
    details: [
      'Classi di resistenza antieffrazione adeguate a ingressi indipendenti e appartamenti',
      'Soluzioni tagliafuoco EI30 ed EI60 per garage, cantine e locali tecnici',
      'Rivestimenti esterni personalizzabili per integrarsi con la facciata esistente',
    ],
    idealFor: 'Ingressi principali, accessi da autorimessa, locali caldaia e vani scala.',
  },
  {
    id: 'Parapetti e ringhiere in vetro',
    title: 'Parapetti e ringhiere in vetro',
    shortLabel: 'Parapetti e ringhiere',
    summary:
      'Parapetti in vetro stratificato e temperato di sicurezza per balconi, terrazze, scale interne e ballatoi con profili minimali.',
    image: 'data:,',
    imageAlt: 'Parapetti e ringhiere in vetro di sicurezza',
    details: [
      'Lastre in vetro stratificato temperato con bordi lavorati e tenuta strutturale',
      'Fissaggio con profilo continuo in alluminio anodizzato o borchie puntuali',
      'Dimensionamento conforme ai requisiti di sicurezza per edifici residenziali in Svizzera',
    ],
    idealFor: 'Balconi panoramici, terrazze sul lago, scale moderne e soppalchi.',
  },
  {
    id: 'Tende da sole e tende zip',
    title: 'Tende da sole e tende zip per esterni',
    shortLabel: 'Tende da sole e zip',
    summary:
      'Tende a bracci estensibili, a cassonetto integrale e schermature verticali zip antivento con tessuti tecnici ad alta protezione solare.',
    image: '/src/assets/images/service_tende_1796390996748.jpg',
    imageAlt: 'Tenda da sole a cassonetto estesa sopra una terrazza residenziale con luce pomeridiana',
    details: [
      'Cassonetto chiuso che protegge telo e bracci meccanici durante i mesi invernali',
      'Guide laterali zip per schermature verticali stabili anche in presenza di vento',
      'Motorizzazione silenziosa con comando a parete, telecomando o sensore sole-vento',
    ],
    idealFor: 'Balconi, grandi vetrate e terrazze esposte a forte irraggiamento estivo.',
  },
  {
    id: 'Pergole e lamelle',
    title: 'Pergole e coperture a lamelle orientabili',
    shortLabel: 'Pergole e lamelle',
    summary:
      'Strutture portanti in alluminio con lamelle orientabili, grondaia integrata nei montanti e possibili chiusure laterali.',
    image: '/src/assets/images/service_pergole_1796390997846.jpg',
    imageAlt: 'Pergola bioclimatica in alluminio scuro con lamelle orientabili sopra un patio in pietra',
    details: [
      'Orientamento motorizzato delle lamelle per regolare luce, ricambio d’aria e riparo',
      'Scarico acque meteoriche integrato all’interno dei pilastri portanti',
      'Predisposizione per chiusure verticali zip e illuminazione LED perimetrale',
    ],
    idealFor: 'Giardini privati, patii e terrazzi abitabili dalla primavera all’autunno.',
  },
  {
    id: 'Zanzariere',
    title: 'Zanzariere su misura per finestre e portefinestre',
    shortLabel: 'Zanzariere',
    summary:
      'Zanzariere a rullo, plissettate o a telaio fisso costruite al millimetro per finestre, portefinestre e ampie aperture scorrevoli.',
    image: 'data:,',
    imageAlt: 'Zanzariere su misura per finestre e portefinestre',
    details: [
      'Modelli plissettati con guida a pavimento ribassata per un passaggio agevole',
      'Reti ad alta trasparenza o filtranti contro insetti e pollini',
      'Profili in alluminio verniciato coordinabili al colore dei serramenti esistenti',
    ],
    idealFor: 'Camere da letto, soggiorni con portefinestre e case vicine a verde o laghi.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Invio richiesta e presa in carico',
    subtitle: 'Inoltro mirato a installatori partner indipendenti',
    description:
      'Compili il modulo con la categoria di intervento e il tuo Comune in Ticino. Questo portale non esegue lavori in proprio: trasmette la tua richiesta a installatori partner indipendenti attivi nella tua zona.',
    deliverables: [
      'Raccolta ordinata delle esigenze e della località dell’immobile',
      'Selezione di installatori partner competenti per la categoria indicata',
      'Richiesta gratuita e priva di vincoli contrattuali',
    ],
    homeownerNote: 'Non servono disegni tecnici o misure esatte: verranno rilevati sul posto.',
  },
  {
    number: '02',
    title: 'Sopralluogo e preventivo diretto',
    subtitle: 'Valutazione tecnica a domicilio con il partner',
    description:
      'L’installatore partner indipendente ti contatta per fissare il sopralluogo presso l’abitazione, rilevare le misure reali, verificare gli ancoraggi e presentarti direttamente un preventivo scritto dettagliato.',
    deliverables: [
      'Rilievo misure sul posto e verifica delle condizioni di installazione',
      'Consulenza su profili, vetri, tessuti, sicurezze e finiture disponibili',
      'Preventivo scritto chiaro emesso direttamente dall’azienda installatrice',
    ],
    homeownerNote: 'Confronti tempi, materiali e costi direttamente con chi eseguirà il lavoro.',
  },
  {
    number: '03',
    title: 'Conferma dell’incarico e installazione',
    subtitle: 'Fornitura e montaggio curati dall’installatore partner',
    description:
      'Se decidi di procedere, confermi l’ordine direttamente all’installatore partner indipendente, che gestisce ordinazione su misura, montaggio a domicilio, regolazioni finali ed eventuale ritiro dei vecchi elementi.',
    deliverables: [
      'Pianificazione delle date di lavoro concordata direttamente con l’installatore',
      'Montaggio eseguito dal partner scelto e collaudo delle aperture o automazioni',
      'Gestione diretta di smaltimento, assistenza e garanzie contrattuali',
    ],
    homeownerNote: 'Decidi in piena autonomia solo dopo aver valutato il preventivo scritto.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'chi-esegue-lavori',
    question: 'Chi esegue i lavori?',
    answer:
      'Questo sito non effettua direttamente forniture né installazioni: raccoglie la tua richiesta e la inoltra a installatori partner indipendenti attivi in Ticino, specializzati nel tipo di intervento richiesto. È l’azienda partner a contattarti per il sopralluogo, preparare il preventivo ed eseguire l’eventuale installazione.',
  },
  {
    id: 'zone-ticino',
    question: 'In quali zone del Ticino è attivo il servizio?',
    answer:
      'Le richieste vengono inoltrate in tutto il Canton Ticino, dal Mendrisiotto e Luganese fino a Locarno, Ascona, Bellinzona e le Tre Valli, mettendo in contatto i proprietari con installatori partner operativi nell’area geografica indicata.',
  },
  {
    id: 'costo-sopralluogo',
    question: 'La richiesta e il sopralluogo comportano un costo o un vincolo?',
    answer:
      'Inviare la richiesta tramite il modulo è gratuito e non impegnativo. Le modalità del sopralluogo e il preventivo scritto ti vengono confermati direttamente dall’installatore partner prima che tu assuma qualsiasi impegno.',
  },
  {
    id: 'opere-murarie',
    question: 'Per sostituire finestre o porte servono opere murarie invasive?',
    answer:
      'Nella maggior parte delle abitazioni gli installatori partner utilizzano tecniche di montaggio su controtelaio esistente o sostituzione pulita senza rompere l’intonaco. Eventuali opere accessorie necessarie vengono valutate e indicate già in fase di sopralluogo.',
  },
  {
    id: 'permessi-pergole',
    question: 'Servono permessi comunali in Ticino per tende, pergole o parapetti?',
    answer:
      'Dipende dal regolamento edilizio del singolo Comune e dalle caratteristiche dell’opera (sporgenza, fissaggio, modifica di facciata o presenza in nucleo storico). Durante il sopralluogo l’installatore partner ti segnala se occorre una notifica comunale o una domanda di costruzione.',
  },
  {
    id: 'tempi-intervento',
    question: 'Come vengono definiti tempi di consegna, smaltimento e garanzie?',
    answer:
      'Tempi previsti di produzione e montaggio, eventuale ritiro e smaltimento dei vecchi elementi e condizioni di garanzia sono indicati direttamente nel preventivo scritto rilasciato dall’installatore partner indipendente.',
  },
];
