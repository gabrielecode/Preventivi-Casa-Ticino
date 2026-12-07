export interface CityPageData {
  slug: 'lugano' | 'bellinzona' | 'locarno' | 'mendrisio' | 'chiasso';
  name: string;
  region: string;
  npaRange: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  climateNote: string;
  architectureNote: string;
  permitsNote: string;
  neighborhoods: string[];
  popularServices: string[];
  localFaq: Array<{ question: string; answer: string }>;
}

export interface SiaStandardItem {
  code: string;
  title: string;
  description: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface TechnicalSpecRow {
  service: string;
  standard: string;
  leadTime: string;
  incentive: string;
}

export const SIA_STANDARDS: SiaStandardItem[] = [
  {
    code: 'Norma SIA 331',
    title: 'Finestre e porte-finestre ad alto isolamento',
    description:
      'Verifica tenuta a pioggia, vento e spifferi. I serramenti a triplo vetro rispettano i valori Uw richiesti in Svizzera.',
    sourceLabel: 'Società svizzera degli ingegneri e degli architetti (SIA)',
    sourceUrl: 'https://www.sia.ch/it/',
  },
  {
    code: 'Programma Edifici TI',
    title: 'Incentivi cantonali e standard Minergie',
    description:
      'La sostituzione di vecchi infissi può accedere ai sussidi energetici del Canton Ticino e alle deduzioni fiscali.',
    sourceLabel: 'Ufficio energia Canton Ticino (ti.ch)',
    sourceUrl: 'https://www4.ti.ch/dt/da/spaas/ufficio-energia/incentivi',
  },
  {
    code: 'Norma SIA 358',
    title: 'Parapetti e ringhiere in vetro di sicurezza',
    description:
      'Definisce altezze minime e resistenza agli urti per balconi, terrazze e scale in vetro stratificato temperato.',
    sourceLabel: 'Standard Minergie ed edilizia svizzera',
    sourceUrl: 'https://www.minergie.ch/it/',
  },
  {
    code: 'VKF / AICAA EI30–EI60',
    title: 'Porte tagliafuoco e protezione antincendio',
    description:
      'Chiusure certificate per autorimesse, locali caldaia e vani scala secondo le prescrizioni svizzere vigenti.',
    sourceLabel: 'Legge federale sulla protezione dei dati (LPD)',
    sourceUrl: 'https://www.fedlex.admin.ch/eli/cc/2022/491/it',
  },
];

export const TECHNICAL_SPECS: TechnicalSpecRow[] = [
  {
    service: 'Finestre e persiane',
    standard: 'SIA 331 · Triplo vetro Uw ≤ 0.9',
    leadTime: '4–6 settimane · Posa 1–2 gg',
    incentive: 'Sì (Programma Edifici / fisco)',
  },
  {
    service: 'Lamelle a pacco e tende zip',
    standard: 'SIA 342 · Motori Somfy / sensori',
    leadTime: '3–5 settimane · Posa 1 gg',
    incentive: 'Deduzione fiscale manutenzione',
  },
  {
    service: 'Porte blindate e tagliafuoco',
    standard: 'RC3/RC4 · VKF EI30 / EI60',
    leadTime: '4–6 settimane · Posa 1 gg',
    incentive: 'Sicurezza e isolamento ingresso',
  },
  {
    service: 'Parapetti in vetro',
    standard: 'SIA 358 · Vetro temperato stratificato',
    leadTime: '3–5 settimane · Posa 1–2 gg',
    incentive: 'Valorizzazione immobile',
  },
  {
    service: 'Pergole bioclimatiche',
    standard: 'SIA 261 carichi neve e vento',
    leadTime: '5–8 settimane · Posa 1–2 gg',
    incentive: 'Verifica notifica comunale',
  },
];

export const TICINO_CITIES: CityPageData[] = [
  {
    slug: 'lugano',
    name: 'Lugano',
    region: 'Luganese e Malcantone',
    npaRange: '6900 – 6999',
    metaTitle: 'Finestre, Serramenti, Tende e Pergole a Lugano | Preventivo 24h',
    metaDescription:
      'Preventivi gratuiti a Lugano e Luganese (NPA 6900–6999) per finestre triplo vetro, persiane, tende da sole, pergole e porte blindate con posatori locali.',
    intro:
      'Ricevi un preventivo gratuito da posatori attivi a Lugano, Paradiso, Massagno, Viganello, Pregassona e in tutto il Luganese.',
    climateNote:
      'Sul bacino del Ceresio servono vetri con ottimo abbattimento acustico per le zone centrali e schermature zip antivento sui terrazzi esposti alle brezze del lago.',
    architectureNote:
      'Interveniamo sia su appartamenti moderni vista lago sia su case di nucleo tra Carona, Gandria, Tesserete e Agno.',
    permitsNote:
      'Nel Comune di Lugano la sostituzione di finestre nello stesso colore non richiede di regola procedura edilizia. Per pergole fisse o cambi di facciata il tecnico verifica subito i vincoli RLP.',
    neighborhoods: ['Lugano Centro', 'Paradiso', 'Massagno', 'Pregassona', 'Viganello', 'Agno e Malcantone'],
    popularServices: ['Finestre triplo vetro acustiche', 'Parapetti in vetro vista lago', 'Tende zip e pergole bioclimatiche'],
    localFaq: [
      {
        question: 'Quanto costa sostituire le finestre in un appartamento a Lugano?',
        answer:
          'Il prezzo dipende da dimensioni, materiale (PVC, legno-alluminio o alluminio) e numero di ante. Con il sopralluogo gratuito ricevi un preventivo esatto in CHF entro 24 ore lavorative.',
      },
      {
        question: 'I posatori gestiscono il trasporto nei centri pedonali di Lugano?',
        answer:
          'Sì. Gli artigiani locali organizzano permessi di accesso temporaneo, protezione delle scale condominiali e smaltimento dei vecchi serramenti.',
      },
    ],
  },
  {
    slug: 'bellinzona',
    name: 'Bellinzona',
    region: 'Bellinzonese e Tre Valli',
    npaRange: '6500 – 6780',
    metaTitle: 'Finestre, Serramenti, Persiane e Pergole a Bellinzona | Preventivo 24h',
    metaDescription:
      'Artigiani locali a Bellinzona, Giubiasco e Tre Valli (NPA 6500–6780) per finestre isolanti, persiane in alluminio, porte blindate e pergole. Sopralluogo gratis.',
    intro:
      'Confronta soluzioni su misura per Bellinzona, Giubiasco, Monte Carasso, Arbedo-Castione e le valli del Sopraceneri.',
    climateNote:
      'Gli inverni più freddi tra Bellinzona e le Tre Valli rendono strategico il passaggio al triplo vetro basso emissivo e ai cassonetti coibentati per tagliare la bolletta di riscaldamento.',
    architectureNote:
      'Dalle case unifamiliari del Piano di Magadino agli edifici storici vicino ai Castelli di Bellinzona, forniamo persiane in alluminio effetto legno conformi ai regolamenti locali.',
    permitsNote:
      'Nei quartieri storici e nei nuclei di Giubiasco o Monte Carasso i colori delle persiane devono rispettare la mappatura comunale. Il tecnico locale ti assiste nella scelta.',
    neighborhoods: ['Bellinzona Centro', 'Giubiasco', 'Monte Carasso', 'Camorino', 'Arbedo-Castione', 'Biasca e Tre Valli'],
    popularServices: ['Finestre ad alto isolamento invernale', 'Persiane in alluminio per nuclei', 'Porte tagliafuoco EI30/EI60'],
    localFaq: [
      {
        question: 'Coprite anche Biasca, Riviera e Leventina?',
        answer:
          'Sì. I nostri partner del Sopraceneri effettuano sopralluoghi gratuiti a Bellinzona, Biasca, Vallemaggia, Blenio e Leventina.',
      },
      {
        question: 'Le pergole resistono al carico neve nelle zone alpine?',
        answer:
          'Sì. Le pergole bioclimatiche proposte vengono dimensionate secondo la norma SIA 261 per resistere al vento e al carico neve di zona.',
      },
    ],
  },
  {
    slug: 'locarno',
    name: 'Locarno',
    region: 'Locarnese, Ascona e Valli',
    npaRange: '6600 – 6699',
    metaTitle: 'Finestre, Tende da Sole, Parapetti e Pergole a Locarno | Preventivo 24h',
    metaDescription:
      'Installatori qualificati a Locarno, Ascona, Muralto e Minusio (NPA 6600–6699) per tende da sole, pergole, parapetti in vetro e finestre su misura.',
    intro:
      'Richiedi un sopralluogo gratuito a Locarno, Ascona, Muralto, Minusio, Losone, Tenero e nelle Terre di Pedemonte.',
    climateNote:
      'Il Locarnese gode del maggior numero di ore di sole in Svizzera: tende da sole a cassonetto, frangisole a lamelle e pergole bioclimatiche abbattono il calore estivo.',
    architectureNote:
      'Proponiamo soluzioni eleganti per residenze secondarie e principali su Brissago, Orselina e Ascona, incluse ringhiere in vetro senza montanti a vista.',
    permitsNote:
      'Sulle zone collinari esposte a vento o nei nuclei di Ascona e Locarno Vecchia l’installatore verifica fissaggi certificati ed eventuali notifiche comunali.',
    neighborhoods: ['Locarno', 'Ascona', 'Muralto', 'Minusio', 'Losone', 'Tenero-Contra'],
    popularServices: ['Tende da sole e lamelle a pacco', 'Parapetti panoramici SIA 358', 'Zanzariere plissettate e antipolline'],
    localFaq: [
      {
        question: 'Posso coordinare il sopralluogo per una casa secondaria ad Ascona o Locarno?',
        answer:
          'Sì. Puoi fissare l’appuntamento anche nel weekend o delegare la consegna chiavi indicando gli orari nelle note del modulo.',
      },
      {
        question: 'Che tessuti consigliate per le tende da sole vicino al Lago Maggiore?',
        answer:
          'Consigliamo tessuti acrilici tinti in massa anti-UV con cassonetto protettivo e sensore vento automatico per evitare danni durante i temporali estivi.',
      },
    ],
  },
  {
    slug: 'mendrisio',
    name: 'Mendrisio',
    region: 'Mendrisiotto e Valle di Muggio',
    npaRange: '6850 – 6883',
    metaTitle: 'Serramenti, Finestre, Pergole e Zanzariere a Mendrisio | Preventivo 24h',
    metaDescription:
      'Preventivi gratuiti a Mendrisio, Riva San Vitale, Stabio e Coldrerio (NPA 6850–6883) per finestre, pergole bioclimatiche, tende e porte blindate.',
    intro:
      'Servizio diretto con artigiani del Mendrisiotto per Mendrisio, Rancate, Ligornetto, Stabio, Capolago, Riva San Vitale e Valle di Muggio.',
    climateNote:
      'Tra estati calde e umidità vicino al lago di Capolago, le zanzariere antipolline e i vetri selettivi offrono comfort costante tutto l’anno.',
    architectureNote:
      'Supportiamo ristrutturazioni di case contadine e villette moderne con serramenti bicolore (legno interno, alluminio esterno) e pergole addossate.',
    permitsNote:
      'Per il Comune aggregato di Mendrisio gli installatori conoscono le prassi dei singoli quartieri, dai centri storici alle zone residenziali.',
    neighborhoods: ['Mendrisio Centro', 'Rancate e Ligornetto', 'Stabio', 'Riva San Vitale', 'Capolago', 'Valle di Muggio'],
    popularServices: ['Finestre bicolore legno-alluminio', 'Pergole bioclimatiche per giardini', 'Zanzariere antipolline su misura'],
    localFaq: [
      {
        question: 'In quanto tempo arriva il tecnico nel Mendrisiotto?',
        answer:
          'La sede operativa coordina direttamente gli installatori della zona: vieni contattato entro 24 ore lavorative per il sopralluogo gratuito.',
      },
      {
        question: 'Sostituite anche solo le zanzariere o una singola porta blindata?',
        answer:
          'Sì. Puoi richiedere un preventivo sia per piccoli interventi singoli sia per la ristrutturazione completa della casa.',
      },
    ],
  },
  {
    slug: 'chiasso',
    name: 'Chiasso',
    region: 'Basso Mendrisiotto',
    npaRange: '6830 – 6839',
    metaTitle: 'Finestre, Porte Blindate, Tende e Serramenti a Chiasso | Preventivo 24h',
    metaDescription:
      'Serramenti isolanti, porte blindate RC3/RC4, tende zip e zanzariere a Chiasso, Balerna, Morbio Inferiore e Vacallo. Preventivo gratis in 24h.',
    intro:
      'Copertura rapida nel Basso Mendrisiotto: Chiasso, Balerna, Morbio Inferiore, Morbio Superiore, Vacallo e Novazzano.',
    climateNote:
      'Vicino alle arterie stradali e ferroviarie di Chiasso e Balerna, i serramenti fonoisolanti (Rw fino a 42–45 dB) trasformano la quiete in casa.',
    architectureNote:
      'Molti stabili e appartamenti richiedono porte blindate classe RC3/RC4 con buon isolamento acustico dal vano scale e porte tagliafuoco EI30 per garage.',
    permitsNote:
      'In condomini e stabili locativi l’installatore rilascia schede tecniche e certificazioni utili per l’approvazione dell’amministrazione.',
    neighborhoods: ['Chiasso', 'Balerna', 'Morbio Inferiore', 'Vacallo', 'Novazzano', 'Pedrinate'],
    popularServices: ['Finestre fonoisolanti ad alta tenuta', 'Porte blindate RC3/RC4', 'Tende da sole per balconi condominiali'],
    localFaq: [
      {
        question: 'Le vostre finestre riducono davvero il rumore del traffico a Chiasso?',
        answer:
          'Sì. Con vetri stratificati acustici e tripla guarnizione perimetrale si ottiene un netto abbattimento dei decibel provenienti da strada e ferrovia.',
      },
      {
        question: 'Fornite certificati EI30 per autorimesse e cantine?',
        answer:
          'Sì. Le porte tagliafuoco installate includono targhetta e certificazione svizzera VKF/AICAA.',
      },
    ],
  },
];
