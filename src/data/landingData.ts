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
  imageWidth: number;
  imageHeight: number;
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
      'Scegli finestre e persiane su misura in PVC, alluminio o legno-alluminio. Riduci subito i costi di riscaldamento, fermi gli spifferi e isoli la casa dai rumori.',
    image: '/assets/aistudio/service_persiane_19b577a6.webp',
    imageWidth: 1024,
    imageHeight: 1024,
    imageAlt:
      'Finestre e persiane su misura ad alto isolamento su casa in pietra a Lugano, Canton Ticino',
    details: [
      'Tripli vetri basso emissivi conformi alla norma SIA 331 e idonei agli incentivi del Programma Edifici Ticino',
      'Vetro fonoisolante contro il traffico urbano e ferramenta antieffrazione RC2',
      'Montaggio pulito senza opere murarie invasive e ritiro dei vecchi infissi',
    ],
    idealFor:
      'Case, appartamenti e stabili a Lugano, Bellinzona, Locarno, Mendrisio e Chiasso.',
  },
  {
    id: 'Lamelle a pacco',
    title: 'Lamelle a pacco e frangisole orientabili',
    shortLabel: 'Lamelle a pacco',
    summary:
      'Installa tende a lamelle in alluminio su misura. Regoli la luce naturale tutto il giorno, blocchi il caldo estivo e proteggi la tua privacy.',
    image: '/assets/aistudio/lamelle_fec34292.webp',
    imageWidth: 1376,
    imageHeight: 768,
    imageAlt:
      'Lamelle a pacco e frangisole orientabili in alluminio antracite su finestra moderna in Canton Ticino',
    details: [
      'Lamelle oscuranti con guarnizione antirumore contro vento e pioggia',
      'Guide laterali rinforzate con blocco antisollevamento di sicurezza',
      'Motore silenzioso con telecomando, domotica o sensori sole-vento',
    ],
    idealFor:
      'Abitazioni moderne, grandi vetrate, uffici e ristrutturazioni in Ticino.',
  },
  {
    id: 'Porte blindate e tagliafuoco',
    title: 'Porte blindate e tagliafuoco certificate',
    shortLabel: 'Porte blindate e tagliafuoco',
    summary:
      'Proteggi la tua famiglia con porte blindate ad alta tenuta termica. Metti a norma garage, cantine e locali tecnici con porte tagliafuoco certificate.',
    image: '/assets/aistudio/porte_blindate_3f37ea34.webp',
    imageWidth: 1200,
    imageHeight: 896,
    imageAlt: 'Installazione porte blindate di sicurezza e tagliafuoco EI30 EI60 in Canton Ticino',
    details: [
      'Classi di sicurezza RC3 ed RC4 con cilindro europeo protetto',
      'Porte tagliafuoco EI30 ed EI60 omologate secondo le norme antincendio svizzere VKF/AICAA',
      'Rivestimenti esterni in legno, alluminio o vetro in linea con la facciata',
    ],
    idealFor: 'Ingressi principali, autorimesse, cantine, locali caldaia e vani scala.',
  },
  {
    id: 'Parapetti e ringhiere in vetro',
    title: 'Parapetti e ringhiere in vetro di sicurezza',
    shortLabel: 'Parapetti e ringhiere',
    summary:
      'Rinnova balconi, terrazze e scale con parapetti in vetro stratificato temperato. Ottieni massima luce, sicurezza certificata SIA 358 e zero manutenzione.',
    image: '/assets/aistudio/parapetti_33806d2c.webp',
    imageWidth: 1200,
    imageHeight: 896,
    imageAlt: 'Posa parapetti e ringhiere in vetro stratificato per balconi a Locarno e Lugano, Ticino',
    details: [
      'Vetro temperato stratificato ad alta resistenza contro urti, vento e gelo',
      'Profili minimali in alluminio anodizzato oppure borchie in acciaio inox',
      'Progettazione e collaudo conformi alle norme svizzere SIA 358',
    ],
    idealFor: 'Balconi panoramici, terrazze vista lago, attici e scale interne.',
  },
  {
    id: 'Tende da sole e tende zip',
    title: 'Tende da sole e tende zip antivento',
    shortLabel: 'Tende da sole e zip',
    summary:
      'Ombreggia balconi e vetrate con tende a bracci, a cassonetto o verticali zip antivento. Tieni fresca la casa in estate e riduci l’uso del climatizzatore.',
    image: '/assets/aistudio/service_tende_645cad81.webp',
    imageWidth: 1024,
    imageHeight: 1024,
    imageAlt:
      'Installazione tenda da sole a cassonetto motorizzata su terrazza a Bellinzona, Canton Ticino',
    details: [
      'Tessuti tecnici anti-UV e idrorepellenti con cassonetto chiuso tutto l’anno',
      'Guide laterali zip antivento ideali sulle zone ventilate dei laghi ticinesi',
      'Motore Somfy silenzioso con sensore automatico sole e vento',
    ],
    idealFor: 'Balconi esposti a sud, vetrate e terrazze tra Mendrisio, Chiasso e Locarno.',
  },
  {
    id: 'Pergole e lamelle',
    title: 'Pergole bioclimatiche e coperture a lamelle',
    shortLabel: 'Pergole e lamelle',
    summary:
      'Vivi il giardino o il terrazzo dieci mesi l’anno. Le pergole in alluminio con lamelle orientabili proteggono da sole, pioggia e vento e aumentano il valore della casa.',
    image: '/assets/aistudio/service_pergole_9083462e.webp',
    imageWidth: 1024,
    imageHeight: 1024,
    imageAlt:
      'Montaggio pergola bioclimatica in alluminio con lamelle orientabili a Mendrisio, Canton Ticino',
    details: [
      'Lamelle orientabili motorizzate per regolare ombra e ricambio d’aria naturale',
      'Scarico nascosto dell’acqua piovana integrato nei pilastri',
      'Possibilità di aggiungere vetrate scorrevoli, tende zip e luci LED',
    ],
    idealFor: 'Giardini privati, patii e terrazzi abitabili in tutto il Canton Ticino.',
  },
  {
    id: 'Zanzariere',
    title: 'Zanzariere su misura antipolline e ad alta trasparenza',
    shortLabel: 'Zanzariere',
    summary:
      'Dormi con le finestre aperte tutta l’estate. Realizziamo zanzariere plissettate, a rullo o fisse al millimetro contro zanzare, cimici e pollini.',
    image: '/assets/aistudio/zanzariera_23f08b58.webp',
    imageWidth: 1200,
    imageHeight: 896,
    imageAlt: 'Installazione zanzariere plissettate su misura per portefinestre in Canton Ticino',
    details: [
      'Guida a pavimento ribassata da 4 mm anti-inciampo sulle portefinestre',
      'Reti trasparenti ad alta visibilità o certificate antipolline',
      'Telai in alluminio verniciati nello stesso colore RAL delle tue finestre',
    ],
    idealFor: 'Camere da letto, soggiorni e case vicino a laghi, boschi e giardini.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Richiesta rapida in 60 secondi',
    subtitle: 'Scegli il servizio e indichi il tuo Comune in Ticino',
    description:
      'Selezioni il lavoro desiderato e scrivi il tuo NPA ticinese. Inoltriamo la richiesta a installatori partner selezionati attivi nella tua zona. Il servizio è gratuito e non crea alcun vincolo.',
    deliverables: [
      'Contatto diretto con un’azienda o artigiano della tua regione ticinese',
      'Zero call center: ti chiama solo il tecnico incaricato del tuo lavoro',
      'Servizio gratuito al 100% senza obbligo di acquisto',
    ],
    homeownerNote: 'Non servono misure esatte: bastano poche note indicative.',
  },
  {
    number: '02',
    title: 'Ricontatto in 1-2 giorni e sopralluogo gratuito',
    subtitle: 'Valutazione tecnica diretta a domicilio',
    description:
      'Ti ricontattiamo entro 1-2 giorni lavorativi per fissare insieme un sopralluogo gratuito a casa tua. L’installatore prende le misure esatte e ti invia un preventivo chiaro in CHF.',
    deliverables: [
      'Rilievo misure esatto e controllo di cassonetti, soglie e ponti termici',
      'Consulenza pratica su materiali, vetri e incentivi cantonali disponibili',
      'Offerta scritta trasparente con tutte le voci incluse in CHF',
    ],
    homeownerNote: 'Confronti prezzi, tempi e campioni con calma prima di decidere.',
  },
  {
    number: '03',
    title: 'Posa a regola d’arte e garanzia svizzera',
    subtitle: 'Montaggio pulito e smaltimento vecchi infissi',
    description:
      'Se accetti il preventivo, confermi il lavoro direttamente con l’installatore. Il team produce i componenti su misura, esegue il montaggio rapido e ritira i vecchi telai.',
    deliverables: [
      'Posa certificata senza lavori murari invasivi né polvere inutile',
      'Smaltimento ecologico dei vecchi serramenti su richiesta',
      'Garanzia svizzera secondo il Codice delle Obbligazioni e norme SIA',
    ],
    homeownerNote: 'Paghi solo se approvi il preventivo scritto dell’artigiano.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'costo-sopralluogo',
    question: 'La richiesta di preventivo e il sopralluogo in Ticino sono davvero gratuiti?',
    answer:
      'Sì. Inviare la richiesta su Preventivi Casa Ticino è gratuito al 100% e senza impegno. Ti ricontattiamo entro 1-2 giorni lavorativi per fissare il sopralluogo e preparare un preventivo scritto in CHF.',
  },
  {
    id: 'incentivi-cantonali',
    question: 'Ci sono incentivi cantonali o detrazioni fiscali per cambiare le finestre in Ticino?',
    answer:
      'Sì. Il Programma Edifici del Canton Ticino eroga contributi per il risanamento energetico con finestre ad alte prestazioni (valore Uw conforme). Inoltre puoi dedurre i costi di manutenzione dalle imposte cantonali. L’installatore ti consegna le schede tecniche durante il sopralluogo.',
  },
  {
    id: 'tempi-posa-smaltimento',
    question: 'Quanto tempo serve per la posa e chi gestisce lo smaltimento dei vecchi infissi?',
    answer:
      'La produzione su misura richiede in media 4–7 settimane dall’ordine. Il montaggio in appartamento o casa richiede di solito 1 o 2 giorni. Quasi tutti gli installatori includono nel preventivo il ritiro e lo smaltimento dei vecchi serramenti.',
  },
  {
    id: 'opere-murarie',
    question: 'Per sostituire finestre o porte blindate servono opere murarie invasive?',
    answer:
      'No nella maggior parte dei casi. I posatori in Ticino montano i nuovi infissi sul telaio esistente oppure sostituiscono il blocco senza rompere intonaco o piastrelle. Eventuali opere accessorie vengono sempre indicate prima nel preventivo.',
  },
  {
    id: 'garanzia-svizzera',
    question: 'Che tipo di garanzia viene offerta su serramenti, pergole e montaggio?',
    answer:
      'Tutti i lavori seguono la garanzia svizzera prevista dal Codice delle Obbligazioni e dalle norme SIA. Restano inoltre valide le garanzie dei produttori su profili, vetri camera, guarnizioni e motori.',
  },
  {
    id: 'permessi-pergole',
    question: 'Servono permessi comunali in Ticino per tende da sole, pergole o parapetti?',
    answer:
      'Dipende dal regolamento edilizio del tuo Comune, soprattutto nei nuclei storici o per strutture fisse. Durante il sopralluogo il tecnico verifica subito se serve una notifica comunale o una domanda di costruzione.',
  },
  {
    id: 'chi-esegue-lavori',
    question: 'Chi esegue i lavori e quali zone del Canton Ticino sono coperte?',
    answer:
      'Collaboriamo con aziende e installatori indipendenti di tutto il Canton Ticino: Lugano, Bellinzona, Locarno, Mendrisio, Chiasso e Tre Valli. Parli e firmi il contratto direttamente con l’artigiano locale della tua zona.',
  },
];
