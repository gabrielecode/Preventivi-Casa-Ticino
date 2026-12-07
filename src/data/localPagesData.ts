export interface CaseStudyItem {
  title: string;
  propertyType: string;
  problem: string;
  solution: string;
  result: string;
}

export interface LocalTestimonial {
  author: string;
  zone: string;
  service: string;
  quote: string;
}

export interface AuthoritativeSource {
  label: string;
  description: string;
  url: string;
}

export interface GbpLocalConfig {
  primaryCategory: string;
  serviceArea: string;
  napEntity: string;
  napLocation: string;
  directories: Array<{
    name: string;
    purpose: string;
    url: string;
  }>;
}

export interface CityPageData {
  slug: 'lugano' | 'bellinzona' | 'locarno' | 'mendrisio' | 'chiasso';
  name: string;
  region: string;
  npaRange: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  localAngle: string;
  landmark: string;
  travelTimeFromHq: string;
  introParagraphs: string[];
  climateNote: string;
  architectureNote: string;
  caseStudies: CaseStudyItem[];
  testimonial: LocalTestimonial;
  permitsHeading: string;
  permitsNote: string;
  permitsSourceLabel: string;
  permitsSourceUrl: string;
  neighborhoods: string[];
  popularServices: string[];
  localFaq: Array<{ question: string; answer: string }>;
  authoritativeSources: AuthoritativeSource[];
  gbpConfig: GbpLocalConfig;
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

export const EDITORIAL_AUTHOR = {
  name: 'Gabriele Sestito',
  qualification: 'Coordinatore Tecnico Edile e Rete Artigiani Ticino — Connect & Create',
  experience: '10 anni di esperienza nel settore serramenti, involucro edilizio e coordinamento posatori in Canton Ticino',
  hqLocation: '6834 Morbio Inferiore (TI), Svizzera',
  publishedAt: '2026-06-01',
  publishedLabel: '1 giugno 2026',
  updatedAt: '2026-12-07',
  updatedLabel: '7 dicembre 2026',
};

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
    sourceLabel: 'Prescrizioni antincendio AICAA / VKF (bsvonline.ch)',
    sourceUrl: 'https://www.bsvonline.ch/it/',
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
    slug: 'chiasso',
    name: 'Chiasso',
    region: 'Basso Mendrisiotto',
    npaRange: '6830 – 6839',
    metaTitle: 'Installazione Finestre a Chiasso: Isolamento Acustico e Porte Blindate | Preventivo 24h',
    metaDescription:
      'Serramenti fonoisolanti, porte blindate RC3/RC4 e schermature solari a Chiasso, Balerna e Morbio Inferiore. Sopralluogo in 5 minuti dalla sede locale.',
    heroTitle: 'Installazione Finestre a Chiasso: Isolamento Acustico per il Traffico di Confine',
    localAngle: 'Traffico transfrontaliero A2, asse ferroviario FFS e sicurezza condominiale',
    landmark: 'Corso San Gottardo, Piazza Indipendenza e Stazione FFS di Chiasso',
    travelTimeFromHq: '5–8 minuti dalla sede operativa di Morbio Inferiore (2,8 km)',
    introParagraphs: [
      'Chi abita o gestisce uffici lungo Corso San Gottardo, nei pressi della Stazione FFS o attorno a Piazza Indipendenza conosce bene la sfida quotidiana del Basso Mendrisiotto: il rumore continuo generato dal traffico doganale, dall’autostrada A2 e dai convogli ferroviari notturni, unito alle correnti umide che risalgono la piana verso Balerna e Vacallo.',
      'La nostra sede operativa di Morbio Inferiore dista appena 5–8 minuti d’auto dal centro di Chiasso (2,8 km). Questa vicinanza immediata consente ai posatori certificati della rete di intervenire rapidamente per rilievi laser millimetrici, verifiche sui cassonetti delle tapparelle esistenti e posa di finestre fonoisolanti a triplo vetro stratificato acustico (Rw 42–45 dB), porte blindate classe RC3/RC4 per vani scala condominiali e porte tagliafuoco EI30/EI60 per autorimesse sotterranee.',
    ],
    climateNote:
      'La conca tra Chiasso, Seseglio e Pedrinate combina traffico pesante di confine ed elevata umidità notturna nei mesi autunnali. Profili multicamera a taglio termico con tripla guarnizione perimetrale prevengono condensa sui vetri e ponti termici vicino ai davanzali.',
    architectureNote:
      'Il patrimonio immobiliare chiassese alterna palazzine anni ’60–’80 tra Via Dunant e Via Soldini a moderni stabili commerciali e residenze collinari verso Morbio e Pedrinate, dove sono richiesti infissi bicolore e schermature solari motorizzate.',
    caseStudies: [
      {
        title: 'Appartamento anni ’70 in Via Dunant, Chiasso',
        propertyType: 'Appartamento 4.5 locali · Terzo piano fronte strada',
        problem:
          'I vecchi infissi in legno a vetro singolo lasciavano filtrare il rumore dei mezzi pesanti diretti in dogana e causavano spifferi invernali con bollette elevate.',
        solution:
          'Sostituzione in 2 giorni senza opere murarie con serramenti in PVC-alluminio a tripla guarnizione, vetro stratificato acustico 44.2/16/4/16/44.2 e coibentazione dei cassonetti.',
        result:
          'Abbattimento acustico certificato di 43 dB in camera da letto e riduzione stimata del 31% sul fabbisogno termico stagionale.',
      },
      {
        title: 'Stabile locativo in Corso San Gottardo, Chiasso',
        propertyType: 'Condominio residenziale · 8 unità abitative',
        problem:
          'L’amministrazione cercava porte d’ingresso blindate uniformi e chiusure tagliafuoco conformi per il collegamento tra autorimessa e vano scale.',
        solution:
          'Posa coordinata di 8 porte blindate classe RC3 con pannello fonoassorbente (39 dB) verso il pianerottolo e 2 porte tagliafuoco EI30 certificate VKF al piano interrato.',
        result:
          'Collaudo antincendio superato alla prima verifica comunale e aumento della sicurezza percepita dagli inquilini senza variare l’estetica del vano scale.',
      },
    ],
    testimonial: {
      author: 'Marco R.',
      zone: 'Zona Stazione / Boffalora, Chiasso',
      service: 'Finestre triplo vetro fonoisolanti',
      quote:
        '«Abitando a trecento metri dai binari di Chiasso dormivo sempre con i tappi. Dopo la posa delle nuove finestre acustiche e dei cassonetti isolati, il silenzio in casa è cambiato dal giorno alla notte.»',
    },
    permitsHeading: 'Normative edilizie, condomini e autorizzazioni a Chiasso',
    permitsNote:
      'Nel Comune di Chiasso la sostituzione delle finestre in stabili esistenti non richiede di norma una domanda di costruzione formale purché vengano mantenuti colore, partitura dei telai e aspetto esteriore della facciata. Diverso è il caso dei balconi condominiali su Corso San Gottardo o nei nuclei storici di Pedrinate e Seseglio: per tende da sole a bracci, schermature zip esterne o modifiche cromatiche occorre prima la delibera dell’assemblea condominiale e una verifica con l’Ufficio Tecnico Comunale secondo il Piano Regolatore vigente. Per le autorimesse collettive è inoltre obbligatorio installare porte tagliafuoco munite di targhetta e dichiarazione di conformità VKF/AICAA.',
    permitsSourceLabel: 'Ufficio Tecnico e Regolamento Edilizio — Comune di Chiasso (chiasso.ch)',
    permitsSourceUrl: 'https://www.chiasso.ch/',
    neighborhoods: ['Chiasso Centro', 'Boffalora', 'Pedrinate e Seseglio', 'Balerna', 'Morbio Inferiore', 'Vacallo e Novazzano'],
    popularServices: [
      'Finestre fonoisolanti Rw 42–45 dB',
      'Porte blindate RC3/RC4 per condomini',
      'Porte tagliafuoco EI30/EI60 certificate VKF',
      'Tende da sole e lamelle motorizzate',
    ],
    localFaq: [
      {
        question: 'Quanto incidono i vetri acustici sul rumore di Corso San Gottardo e ferrovia a Chiasso?',
        answer:
          'Con vetri stratificati asimmetrici con pellicola PVB acustica, tripla guarnizione e posa sigillata secondo SIA 331 si raggiungono abbattimenti reali tra 42 e 45 dB, attenuando nettamente clacson, transito ferroviario e traffico notturno.',
      },
      {
        question: 'Serve il permesso dell’assemblea condominiale per sostituire finestre o tende a Chiasso?',
        answer:
          'Per le finestre identiche per colore e suddivisione esterna di solito basta una comunicazione all’amministratore. Per tende da sole, zanzariere sporgenti o cambi tinta è invece richiesta l’approvazione assembleare secondo il regolamento PPP del condominio.',
      },
      {
        question: 'Quanto tempo richiede il sopralluogo gratuito dalla sede di Morbio Inferiore?',
        answer:
          'Operando a soli 5–8 minuti da Chiasso, il tecnico fissa il rilievo gratuito entro 24–48 ore lavorative dalla richiesta, porta i campioni di profilo in loco e consegna un preventivo dettagliato in CHF con eventuale calcolo sussidi.',
      },
    ],
    authoritativeSources: [
      {
        label: 'Comune di Chiasso — Ufficio Tecnico ed Edilizia Privata',
        description: 'Informazioni ufficiali su procedure edilizie, notifiche e Piano Regolatore comunale.',
        url: 'https://www.chiasso.ch/',
      },
      {
        label: 'Ufficio federale dell’energia (UFE) — Finestre ed efficienza energetica',
        description: 'Linee guida federali su valori Uw, risparmio energetico e riqualificazione dell’involucro.',
        url: 'https://www.bfe.admin.ch/bfe/it/home.html',
      },
    ],
    gbpConfig: {
      primaryCategory: 'Servizio di installazione finestre',
      serviceArea: 'Chiasso (6830), Balerna (6828), Morbio Inferiore (6834), Vacallo (6833), Novazzano (6883), Pedrinate',
      napEntity: 'Preventivi Casa Ticino — Connect & Create di G. Sestito',
      napLocation: '6834 Morbio Inferiore (TI), Svizzera',
      directories: [
        {
          name: 'local.ch',
          purpose: 'Coerenza NAP primaria per ricerche locali nel Basso Mendrisiotto (nome, sede 6834 Morbio Inferiore, categoria serramenti).',
          url: 'https://www.local.ch/it',
        },
        {
          name: 'search.ch',
          purpose: 'Allineamento directory svizzera per copertura comunale su Chiasso, Balerna e Mendrisiotto.',
          url: 'https://www.search.ch/',
        },
      ],
    },
  },
  {
    slug: 'lugano',
    name: 'Lugano',
    region: 'Luganese e Malcantone',
    npaRange: '6900 – 6999',
    metaTitle: 'Installazione Finestre e Parapetti a Lugano: Protezione dal Vento del Ceresio | Preventivo 24h',
    metaDescription:
      'Serramenti triplo vetro, parapetti panoramici SIA 358 e pergole antivento a Lugano, Paradiso e Massagno. Sopralluogo in 25 minuti da Morbio Inferiore.',
    heroTitle: 'Serramenti e Parapetti a Lugano: Comfort Termico e Tenuta per il Bacino del Ceresio',
    localAngle: 'Microclima lacustre del Ceresio, terrazze panoramiche e nuclei storici sotto RLP',
    landmark: 'Piazza della Riforma, Parco Ciani, Lungolago di Paradiso e Viale Castagnola',
    travelTimeFromHq: '25–30 minuti via A2 dalla sede operativa di Morbio Inferiore (26 km)',
    introParagraphs: [
      'Progettare finestre, parapetti in vetro o schermature solari tra Piazza della Riforma, Viale Castagnola e il Lungolago di Paradiso richiede soluzioni studiate per il microclima del Ceresio: forti escursioni tra brezza lacustre serale e irraggiamento diretto estivo sulle facciate esposte a sud, oltre ai vincoli architettonici delle zone pedonali e dei quartieri collinari tra Massagno, Breganzona e Pregassona.',
      'I nostri installatori partner raggiungono Lugano e tutto il Luganese in 25–30 minuti via A2 dalla sede di Morbio Inferiore (26 km). Coordinano direttamente i permessi di carico/scarico nelle zone ZTL del centro, utilizzano autoscale o elevatori per piani alti con vista lago e forniscono serramenti in legno-alluminio, parapetti tutto-vetro SIA 358 senza montanti e tende verticali zip antivento certificate.',
    ],
    climateNote:
      'L’esposizione sul bacino di Lugano e le raffiche di vento da nord (favonio) o da sud lungo il lago impongono serramenti ad alta classe di tenuta all’aria e alla pioggia battente (SIA 331) e tende zip guidate in alluminio con anemometro automatico.',
    architectureNote:
      'Il tessuto urbano spazia dagli edifici storici porticati di Lugano Centro e Gandria alle residenze contemporanee vista lago a Castagnola, Montagnola e Paradiso, dove prevalgono grandi alzanti scorrevoli minimali e ringhiere vetrate extrachiare.',
    caseStudies: [
      {
        title: 'Attico vista lago su Viale Castagnola, Lugano',
        propertyType: 'Attico contemporaneo · Terrazza panoramica di 42 m²',
        problem:
          'La vecchia ringhiera metallica ostruiva la vista sul Monte San Salvatore e le raffiche provenienti dal Ceresio rendevano inutilizzabile la terrazza per gran parte della primavera.',
        solution:
          'Posa di parapetti in vetro temperato stratificato 10+10.4 con profilo a pavimento a scomparsa conforme alla norma SIA 358 e installazione di pergola bioclimatica con schermatura zip laterale.',
        result:
          'Massima trasparenza panoramica certificata agli urti e terrazza vivibile tutto l’anno con schermatura solare automatizzata al vento.',
      },
      {
        title: 'Casa di nucleo a Carona, Lugano',
        propertyType: 'Edificio storico ristrutturato · 3 piani fuori terra',
        problem:
          'Il proprietario doveva sostituire finestre deteriorate rispettando i vincoli cromatici del nucleo storico e migliorando l’isolamento invernale.',
        solution:
          'Fornitura su misura di serramenti in legno-alluminio con profilo sottile, traversini all’inglese esterni e triplo vetro basso emissivo Uw 0.78 W/m²K.',
        result:
          'Piena approvazione estetica nel nucleo di Carona, accesso alla pratica di incentivo del Programma Edifici e riduzione netta degli spifferi.',
      },
    ],
    testimonial: {
      author: 'Elena B.',
      zone: 'Paradiso / Riva Caccia, Lugano',
      service: 'Tende zip antivento e alzanti scorrevoli',
      quote:
        '«A Paradiso il vento dal lago piegava le vecchie tende a bracci. Con le guide zip motorizzate e i nuovi scorrevoli abbiamo guadagnato luce, silenzio e nessun pensiero quando arriva un temporale.»',
    },
    permitsHeading: 'Vincoli RLP, centri storici e logistica ZTL nel Comune di Lugano',
    permitsNote:
      'Nel Comune di Lugano gli interventi sulle facciate devono rispettare il Regolamento Edilizio e il Piano Regolatore (PR), con attenzione particolare ai nuclei tradizionali (Carona, Gandria, Brè, centro storico) e alle fasce di rispetto del lago. La sostituzione di finestre mantenendo dimensioni, partizioni e tonalità esistenti rientra nella manutenzione ordinaria senza domanda di costruzione; per pergole bioclimatiche fisse, ampliamenti di apertura o nuovi parapetti vetrati è invece prevista la procedura di notifica o domanda edilizia tramite la Divisione Edilizia Privata. Nelle vie pedonali intorno a Piazza Riforma gli artigiani gestiscono preventivamente l’autorizzazione d’accesso temporaneo per i furgoni.',
    permitsSourceLabel: 'Città di Lugano — Divisione Edilizia Privata e Piano Regolatore (lugano.ch)',
    permitsSourceUrl: 'https://www.lugano.ch/',
    neighborhoods: ['Lugano Centro', 'Paradiso', 'Massagno e Savosa', 'Viganello e Pregassona', 'Castagnola e Gandria', 'Agno e Malcantone'],
    popularServices: [
      'Alzanti scorrevoli e finestre legno-alluminio',
      'Parapetti in vetro panoramici SIA 358',
      'Tende zip antivento e pergole bioclimatiche',
      'Persiane in alluminio per nuclei storici',
    ],
    localFaq: [
      {
        question: 'Serve un permesso comunale per montare una pergola bioclimatica o un parapetto in vetro a Lugano?',
        answer:
          'Per pergole ancorate a terra/facciata o cambi di parapetto in facciata occorre verificare con l’Edilizia Privata di Lugano se basta una notifica o serve domanda edilizia (specie in zona nucleo o vista lago). Il tecnico esegue la verifica preliminare durante il sopralluogo.',
      },
      {
        question: 'Come gestite la posa e lo smaltimento nei quartieri pedonali di Lugano Centro?',
        answer:
          'Gli installatori partner si occupano dei permessi di transito ZTL presso la Polizia Comunale, proteggono ascensori e scale condominiali e smaltiscono i vecchi telai presso centri di riciclaggio autorizzati del Luganese.',
      },
      {
        question: 'Quali infissi convengono per ottenere gli incentivi energetici a Lugano?',
        answer:
          'Per accedere ai contributi del Programma Edifici Ticino e alle deduzioni fiscali è consigliato installare finestre a triplo vetro con valore Uw ≤ 0.85–0.90 W/m²K accompagnate dalla documentazione tecnica SIA 331.',
      },
    ],
    authoritativeSources: [
      {
        label: 'Città di Lugano — Edilizia Privata e Normative Comunali',
        description: 'Portale ufficiale per domande di costruzione, notifiche, ZTL e tutela dei nuclei del Luganese.',
        url: 'https://www.lugano.ch/',
      },
      {
        label: 'Programma Edifici Canton Ticino — Sussidi sostituzione serramenti',
        description: 'Requisiti tecnici cantonali e modulistica ufficiale per incentivi sull’involucro edilizio.',
        url: 'https://www4.ti.ch/dt/da/spaas/ufficio-energia/incentivi',
      },
    ],
    gbpConfig: {
      primaryCategory: 'Fornitore di finestre e serramenti',
      serviceArea: 'Lugano (6900), Paradiso (6900), Massagno (6900), Pregassona (6963), Viganello (6962), Agno e Malcantone',
      napEntity: 'Preventivi Casa Ticino — Connect & Create di G. Sestito',
      napLocation: '6834 Morbio Inferiore (TI), Svizzera',
      directories: [
        {
          name: 'local.ch',
          purpose: 'Presidio locale per l’area di Lugano e Malcantone con dati NAP coerenti alla sede ticinese.',
          url: 'https://www.local.ch/it',
        },
        {
          name: 'search.ch',
          purpose: 'Citazione aziendale svizzera per ricerche geolocalizzate su Lugano e comuni limitrofi.',
          url: 'https://www.search.ch/',
        },
      ],
    },
  },
  {
    slug: 'bellinzona',
    name: 'Bellinzona',
    region: 'Bellinzonese e Tre Valli',
    npaRange: '6500 – 6780',
    metaTitle: 'Finestre e Persiane a Bellinzona: Isolamento Invernale e Nuclei UNESCO | Preventivo 24h',
    metaDescription:
      'Serramenti triplo vetro ad alta tenuta termica, persiane per centri storici UNESCO e pergole SIA 261 a Bellinzona, Giubiasco e Tre Valli.',
    heroTitle: 'Finestre e Persiane a Bellinzona: Efficienza Termica per Inverni Alpini e Nuclei UNESCO',
    localAngle: 'Patrimonio UNESCO dei Castelli, vento da nord (favonio) e rigori invernali verso le Tre Valli',
    landmark: 'Castelgrande, Piazza Collegiata, Viale Stazione e Piazza Nosetto',
    travelTimeFromHq: '40–45 minuti via A2/Monte Ceneri da Morbio Inferiore (52 km)',
    introParagraphs: [
      'A Bellinzona, tra Piazza Collegiata, Viale Stazione e le pendici di Castelgrande, le esigenze legate a finestre, persiane e coperture esterne uniscono due fattori ben precisi: il rispetto rigoroso dei nuclei storici legati al sito UNESCO dei Tre Castelli e la necessità di contrastare le raffiche di vento da nord che scendono dalle valli insieme a inverni decisamente più freddi rispetto al Sottoceneri.',
      'Grazie alla galleria di base del Monte Ceneri e all’asse A2, i tecnici della nostra rete operano quotidianamente nel Bellinzonese e verso Biasca e le Tre Valli in circa 40–45 minuti dalla sede di Morbio Inferiore, collaborando con posatori radicati nel Sopraceneri. Progettiamo finestre a triplo vetro basso emissivo con valore Uw fino a 0.75 W/m²K, persiane in alluminio verniciato opaco conformi ai piani cromatici e pergole dimensionate ai carichi neve SIA 261.',
    ],
    climateNote:
      'Il fondovalle tra Bellinzona, Giubiasco e Biasca registra temperature notturne invernali rigide e forti venti di favonio: i cassonetti coibentati e i giunti di posa nastrati eliminano spifferi e dispersioni termiche.',
    architectureNote:
      'Dalle case patrizie nel centro storico ai quartieri residenziali di Monte Carasso, Camorino e Arbedo-Castione, cresce la richiesta di persiane in alluminio effetto legno a zero manutenzione e finestre bicolore.',
    caseStudies: [
      {
        title: 'Casa unifamiliare a Monte Carasso, Bellinzona',
        propertyType: 'Villetta anni ’80 · 2 piani con giardino',
        problem:
          'Persiane in legno scrostate dal sole e dal vento e vetri doppi datati che causavano formazione di muffa negli angoli delle camere durante l’inverno.',
        solution:
          'Installazione di 11 finestre in PVC-alluminio triplo vetro Uw 0.80 W/m²K con posa certificata a nastro autoespandente e persiane in alluminio verde bosco a lamelle orientabili.',
        result:
          'Eliminazione immediata della condensa perimetrale, miglioramento di 2 classi termiche sui serramenti e nessuna necessità di riverniciatura futura.',
      },
      {
        title: 'Palazzina vicino a Piazza Nosetto, Bellinzona',
        propertyType: 'Edificio storico di nucleo · 4 piani',
        problem:
          'Necessità di rinnovare i serramenti esterni mantenendo l’estetica tradizionale richiesta nel perimetro di tutela attorno ai Castelli.',
        solution:
          'Rilievo di dettaglio e produzione su misura di serramenti in legno-alluminio con gocciolatoio sagomato e finitura cromatica approvata dal Comune.',
        result:
          'Posa completata in 3 giorni lavorativi con accesso al contributo energetico cantonale e pieno rispetto delle direttive di tutela del nucleo.',
      },
    ],
    testimonial: {
      author: 'Luca T.',
      zone: 'Giubiasco / Pianezzo, Bellinzona',
      service: 'Finestre triplo vetro e persiane in alluminio',
      quote:
        '«Tra vento e gelo invernale le vecchie finestre fischiavano continuamente. Con i nuovi infissi e le persiane in alluminio effetto legno la casa resta calda fino al mattino.»',
    },
    permitsHeading: 'Tutela dei nuclei storici UNESCO e carichi neve SIA 261 a Bellinzona',
    permitsNote:
      'Nella Città aggregata di Bellinzona (dai quartieri centrali a Giubiasco, Monte Carasso e Sementina) gli interventi in zona nucleo o nel perimetro di visibilità dei Castelli UNESCO richiedono il rispetto scrupoloso di materiali, sezioni dei telai e colori delle persiane stabiliti dal Piano Regolatore comunale. Mentre il cambio di finestre identiche all’esistente non necessita in genere di licenza edilizia, qualsiasi modifica di tinta, aggiunta di pergole fisse o chiusura terrazze va verificata presso il Settore Edilizia Privata. Nelle frazioni collinari e verso Biasca e Leventina le pergole bioclimatiche devono inoltre riportare il calcolo strutturale dei carichi neve secondo la norma SIA 261.',
    permitsSourceLabel: 'Città di Bellinzona — Settore Edilizia Privata e Piani Regolatori (bellinzona.ch)',
    permitsSourceUrl: 'https://www.bellinzona.ch/',
    neighborhoods: ['Bellinzona Centro', 'Giubiasco', 'Monte Carasso', 'Camorino e S. Antonino', 'Arbedo-Castione', 'Biasca e Tre Valli'],
    popularServices: [
      'Finestre triplo vetro ad alto risparmio invernale',
      'Persiane in alluminio per nuclei storici',
      'Pergole bioclimatiche SIA 261 anti-neve',
      'Porte tagliafuoco e blindate per stabili',
    ],
    localFaq: [
      {
        question: 'Posso cambiare il colore delle persiane in una casa di nucleo a Bellinzona o Monte Carasso?',
        answer:
          'Nei nuclei storici protetti i colori sono spesso vincolati alla tabella cromatica comunale. Prima di ordinare il materiale, il nostro posatore verifica le prescrizioni del Piano Regolatore di Bellinzona per evitare contestazioni.',
      },
      {
        question: 'Le pergole bioclimatiche installate nel Bellinzonese e in Riviera reggono nevicate abbondanti?',
        answer:
          'Sì, proponiamo strutture in alluminio estruso dimensionate secondo la norma svizzera SIA 261 in base all’altitudine di posa (tra 230 m a Bellinzona e quote superiori nelle Tre Valli) e dotate di lamelle orientabili.',
      },
      {
        question: 'Coprite anche i comuni tra Biasca, Vallemaggia, Blenio e Leventina?',
        answer:
          'Certamente. La rete di artigiani copre regolarmente tutta l’area da Bellinzona a Biasca fino alle valli superiori, garantendo sopralluogo gratuito e preventivo scritto in CHF entro 24 ore lavorative.',
      },
    ],
    authoritativeSources: [
      {
        label: 'Città di Bellinzona — Edilizia Privata e Tutela Nuclei',
        description: 'Riferimenti ufficiali su piani regolatori dei quartieri aggregati e procedure edilizie.',
        url: 'https://www.bellinzona.ch/',
      },
      {
        label: 'SIA — Società svizzera degli ingegneri e degli architetti (SIA 331 / SIA 261)',
        description: 'Normative svizzere di riferimento per tenuta dei serramenti e carichi vento/neve sulle strutture.',
        url: 'https://www.sia.ch/it/',
      },
    ],
    gbpConfig: {
      primaryCategory: 'Servizio di installazione finestre',
      serviceArea: 'Bellinzona (6500), Giubiasco (6512), Monte Carasso (6513), Arbedo-Castione (6517), Biasca (6710) e Tre Valli',
      napEntity: 'Preventivi Casa Ticino — Connect & Create di G. Sestito',
      napLocation: '6834 Morbio Inferiore (TI), Svizzera',
      directories: [
        {
          name: 'local.ch',
          purpose: 'Coerenza dati aziendali NAP per coprire le ricerche nel Bellinzonese e Sopraceneri.',
          url: 'https://www.local.ch/it',
        },
        {
          name: 'search.ch',
          purpose: 'Scheda informativa svizzera per garantire reperibilità uniforme su Bellinzona e Tre Valli.',
          url: 'https://www.search.ch/',
        },
      ],
    },
  },
  {
    slug: 'locarno',
    name: 'Locarno',
    region: 'Locarnese, Ascona e Valli',
    npaRange: '6600 – 6699',
    metaTitle: 'Tende da Sole, Pergole e Finestre a Locarno: Protezione Solare sul Verbano | Preventivo 24h',
    metaDescription:
      'Tende da sole a cassonetto, frangisole, parapetti vista lago e finestre a Locarno, Ascona, Muralto e Minusio. Sopralluogo anche per residenze secondarie.',
    heroTitle: 'Tende, Pergole e Serramenti a Locarno: Protezione Solare e Vista sul Lago Maggiore',
    localAngle: 'Record svizzero di ore di sole, temporali estivi del Verbano e gestione residenze secondarie',
    landmark: 'Piazza Grande, Lungolago Giuseppe Motta, Muralto e Lungolago di Ascona',
    travelTimeFromHq: '50–55 minuti via A2/A13 da Morbio Inferiore (63 km)',
    introParagraphs: [
      'Con il maggior numero di ore di sole di tutta la Svizzera, l’area compresa tra Piazza Grande a Locarno, Muralto, Minusio e il lungolago di Ascona pone priorità diverse rispetto al resto del Cantone: qui la protezione dal surriscaldamento estivo su ampie vetrate e terrazze esposte a sud-ovest è fondamentale quanto l’isolamento termico, ma deve convivere con i violenti temporali estivi tipici del Lago Maggiore.',
      'I nostri partner attivi stabilmente nel Locarnese — raggiungibili in 50–55 minuti anche dalla sede centrale di Morbio Inferiore lungo la direttissima A2/A13 — offrono sopralluoghi flessibili pensati anche per proprietari di case secondarie provenienti dalla Svizzera interna. Forniamo tende da sole a cassonetto con sensore vento/sole, lamelle frangisole motorizzate SIA 342, parapetti panoramici in vetro e zanzariere plissettate.',
    ],
    climateNote:
      'L’irraggiamento intenso da aprile a ottobre sul Verbano e l’umidità costiera richiedono vetri a controllo solare selettivo (valore g ridotto), tessuti acrilici anti-UV tinti in massa e viteria in acciaio inox resistente all’ossidazione.',
    architectureNote:
      'Tra residenze di pregio a Orselina, Brissago e Minusio e palazzine storiche a Locarno Vecchia, la domanda si concentra su grandi vetrate scorrevoli, lamelle orientabili motorizzate e ringhiere trasparenti senza montanti.',
    caseStudies: [
      {
        title: 'Appartamento panoramico a Minusio, Locarno',
        propertyType: 'Residenza vista Lago Maggiore · Terrazza di 28 m²',
        problem:
          'Nel pomeriggio il sole diretto surriscaldava il soggiorno fino a 29 °C nonostante le tende vecchie, ormai sbiadite e soggette a strappi durante le raffiche lacustri.',
        solution:
          'Installazione di tenda da sole a cassonetto integrale in alluminio anodizzato con tessuto acrilico anti-UV e sensore vento/sole Somfy, abbinata a zanzariera plissettata sulla portafinestra.',
        result:
          'Abbassamento di 4,5 °C della temperatura interna nelle ore pomeridiane e chiusura automatica di sicurezza in meno di 12 secondi al sopraggiungere del vento.',
      },
      {
        title: 'Villa collinare a Orselina, Locarno',
        propertyType: 'Casa secondaria · Ristrutturazione facciata sud',
        problem:
          'I proprietari residenti a Zurigo necessitavano di sostituire 6 porte-finestre e il parapetto del balcone delegando interamente rilievo e gestione accesso chiavi.',
        solution:
          'Sopralluogo organizzato su delega, posa di serramenti legno-alluminio con vetro selettivo e ringhiera in vetro stratificato SIA 358 con fissaggio certificato su soletta.',
        result:
          'Consegna chiavi in mano in 3 giorni con report fotografico dettagliato inviato a distanza e zero giornate lavorative perse dai proprietari.',
      },
    ],
    testimonial: {
      author: 'Claudia M.',
      zone: 'Muralto / Lungolago, Locarno',
      service: 'Tenda da sole a cassonetto e lamelle motorizzate',
      quote:
        '«Gestisco una casa a Muralto da fuori Cantone: hanno coordinato il sopralluogo con il custode, montato le nuove lamelle motorizzate con sensore vento e lasciato tutto impeccabile.»',
    },
    permitsHeading: 'Vincoli paesaggistici sul Lago Maggiore e regole per tende a Locarno',
    permitsNote:
      'Nei comuni rivieraschi e collinari di Locarno, Ascona, Muralto e Minusio, l’estetica delle facciate visibili dal lago e dai nuclei storici è regolamentata dai rispettivi Piani Regolatori e dalle norme cantonali sulla protezione del paesaggio. In diversi condomini sul lungolago il colore dei teli delle tende da sole e dei cassonetti è vincolato a tonalità sobrie (beige, sabbia, grigio antracite) deliberate dall’assemblea. Inoltre, per l’installazione di pergole fisse o chiusure vetrate su terrazze a sbalzo è necessaria una verifica preventiva di distanza dai confini e notifica edilizia presso l’Ufficio Tecnico di Locarno.',
    permitsSourceLabel: 'Città di Locarno — Ufficio Tecnico ed Edilizia Privata (locarno.ch)',
    permitsSourceUrl: 'https://www.locarno.ch/',
    neighborhoods: ['Locarno Centro e Vecchia', 'Ascona', 'Muralto', 'Minusio', 'Losone e Solduno', 'Tenero-Contra e Brissago'],
    popularServices: [
      'Tende da sole a cassonetto e tende zip',
      'Lamelle a pacco motorizzate SIA 342',
      'Parapetti in vetro vista Lago Maggiore',
      'Zanzariere plissettate e antipolline',
    ],
    localFaq: [
      {
        question: 'Organizzate sopralluoghi e posa a Locarno o Ascona anche per proprietari di case secondarie?',
        answer:
          'Sì, è uno dei servizi più richiesti nel Locarnese: fissiamo l’appuntamento di sabato o tramite custode/amministratore delegato alle chiavi, inviando rilievo fotografico e preventivo chiaro in CHF via email.',
      },
      {
        question: 'Quali tende da sole resistono meglio al vento improvviso del Lago Maggiore?',
        answer:
          'Consigliamo tende a cassonetto integrale con bracci rinforzati o tende verticali zip con guida laterale continua, sempre abbinate a sensore vento (anemometro) che riavvolge il telo in automatico in caso di raffiche.',
      },
      {
        question: 'Quanto costa indicativamente motorizzare le lamelle a pacco in un appartamento a Locarno?',
        answer:
          'La sostituzione o motorizzazione dipende da larghezza, numero di frangisole e predisposizione elettrica. Dopo il rilievo gratuito ricevi entro 24 ore un’offerta trasparente comprensiva di smaltimento e taratura finecorsa.',
      },
    ],
    authoritativeSources: [
      {
        label: 'Città di Locarno — Settore Edilizia Privata e Pianificazione',
        description: 'Disposizioni comunali per facciate, schermature solari, pergole e tutela dei nuclei storici.',
        url: 'https://www.locarno.ch/',
      },
      {
        label: 'Minergie Svizzera — Protezione termica estiva e schermature solari',
        description: 'Criteri ufficiali svizzeri su ombreggiamento mobile, lamelle e riduzione del surriscaldamento.',
        url: 'https://www.minergie.ch/it/',
      },
    ],
    gbpConfig: {
      primaryCategory: 'Fornitore di tende da sole e pergole',
      serviceArea: 'Locarno (6600), Ascona (6612), Muralto (6600), Minusio (6648), Losone (6616), Tenero-Contra (6598)',
      napEntity: 'Preventivi Casa Ticino — Connect & Create di G. Sestito',
      napLocation: '6834 Morbio Inferiore (TI), Svizzera',
      directories: [
        {
          name: 'local.ch',
          purpose: 'Verifica NAP e posizionamento locale per servizi di schermatura solare e serramenti nel Locarnese.',
          url: 'https://www.local.ch/it',
        },
        {
          name: 'search.ch',
          purpose: 'Consistenza indirizzo e recapiti svizzeri su Locarno, Ascona e valli limitrofe.',
          url: 'https://www.search.ch/',
        },
      ],
    },
  },
  {
    slug: 'mendrisio',
    name: 'Mendrisio',
    region: 'Mendrisiotto e Valle di Muggio',
    npaRange: '6850 – 6883',
    metaTitle: 'Finestre e Zanzariere a Mendrisio: Isolamento Umidità e Nuclei Storici | Preventivo 24h',
    metaDescription:
      'Serramenti bicolore legno-alluminio, pergole da giardino e zanzariere antipolline a Mendrisio, Rancate, Stabio e Capolago. A 8 minuti dalla nostra sede.',
    heroTitle: 'Finestre e Pergole a Mendrisio: Protezione da Umidità e Calura tra Borgo e Capolago',
    localAngle: 'Umidità lacustre di Capolago, nuclei storici dei quartieri aggregati e ville con giardino',
    landmark: 'Piazza del Ponte, Via Lavizzari, Borgo di Rancate e Lido di Capolago',
    travelTimeFromHq: '8–10 minuti dalla sede operativa di Morbio Inferiore (7,5 km)',
    introParagraphs: [
      'Tra Piazza del Ponte, Via Lavizzari e le frazioni collinari di Rancate, Ligornetto e Arzo fino alla riva di Capolago, il territorio di Mendrisio alterna antiche case di nucleo in pietra e ville unifamiliari immerse nel verde. Questo contesto espone gli edifici a due esigenze specifiche: contrastare l’umidità che ristagna vicino al lago di Capolago e nelle valli adiacenti, e schermare il caldo estivo con pergole e zanzariere ad alta filtrazione.',
      'Dalla nostra sede operativa di Morbio Inferiore raggiungiamo Mendrisio e tutto il Mendrisiotto in soli 8–10 minuti (7,5 km). La prossimità territoriale garantisce interventi rapidi per posa di serramenti bicolore (calore del legno all’interno, alluminio protettivo all’esterno), porte d’ingresso isolanti, pergole bioclimatiche per giardini e zanzariere antipolline su misura.',
    ],
    climateNote:
      'Le inversioni termiche invernali sul piano tra Mendrisio e Stabio e i pollini primaverili provenienti dalle aree boschive del Monte Generoso richiedono finestre a taglio termico ad alta tenuta all’aria e reti antipolline certificate.',
    architectureNote:
      'Il Comune aggregato di Mendrisio riunisce dieci quartieri con caratteristiche molto diverse: dalle facciate protette del Magnifico Borgo alle abitazioni moderne di Genestrerio, Besazio e Riva San Vitale.',
    caseStudies: [
      {
        title: 'Casa di nucleo ristrutturata a Rancate, Mendrisio',
        propertyType: 'Casa contadina storica · 2 piani + sottotetto abitabile',
        problem:
          'Spifferi diffusi dalle vecchie ante in legno e formazione di condensa nei locali orientati a nord durante i mesi piovosi.',
        solution:
          'Fornitura su misura di finestre bicolore legno-alluminio (rovere spazzolato interno, antracite opaco esterno) con ferramenta a ribalta nascosta e vetro triplo caldo con canalina warm-edge.',
        result:
          'Comfort termo-igrometrico stabile in tutte le stanze, estetica coerente con il nucleo di Rancate e accesso alle deduzioni fiscali per risparmio energetico.',
      },
      {
        title: 'Villa unifamiliare a Capolago, Mendrisio',
        propertyType: 'Abitazione indipendente · Portico sul giardino',
        problem:
          'Forte presenza di zanzare e insetti vicino alle sponde del Ceresio e terrazzo inutilizzabile nelle giornate estive soleggiate.',
        solution:
          'Installazione di pergola bioclimatica autoportante 4×3,5 m con illuminazione LED integrata e chiusura completa delle porte-finestre con zanzariere plissettate a soglia bassa.',
        result:
          'Spazio esterno sfruttabile da aprile a ottobre e barriera continua contro gli insetti senza ingombri a pavimento per il passaggio verso il giardino.',
      },
    ],
    testimonial: {
      author: 'Simona G.',
      zone: 'Capolago / Salorino, Mendrisio',
      service: 'Finestre bicolore e zanzariere plissettate',
      quote:
        '«A Capolago tra umidità e zanzare non aprivamo più le porte-finestre la sera. Con i nuovi infissi bicolore e le zanzariere a soglia bassa abbiamo risolto entrambi i problemi in una giornata.»',
    },
    permitsHeading: 'Prassi edilizie nei dieci quartieri aggregati di Mendrisio',
    permitsNote:
      'Nel Comune di Mendrisio ogni intervento su facciate o giardini va valutato tenendo conto della zona specifica tra i dieci quartieri aggregati (Mendrisio centro, Rancate, Ligornetto, Arzo, Tremona, Capolago, Besazio, Genestrerio, Meride e Salorino). Nei nuclei tradizionali le persiane e gli scuri devono mantenere il disegno a lamelle tradizionali e le tinte approvate dall’Ufficio Tecnico Comunale, mentre per l’installazione di pergole bioclimatiche fisse in giardino occorre verificare gli indici di occupazione e le distanze da confine previste dal Piano Regolatore unificato.',
    permitsSourceLabel: 'Città di Mendrisio — Ufficio Tecnico ed Edilizia Privata (mendrisio.ch)',
    permitsSourceUrl: 'https://www.mendrisio.ch/',
    neighborhoods: ['Mendrisio Borgo', 'Rancate e Ligornetto', 'Capolago e Riva San Vitale', 'Stabio e Genestrerio', 'Arzo, Tremona e Meride', 'Valle di Muggio'],
    popularServices: [
      'Finestre bicolore legno-alluminio SIA 331',
      'Pergole bioclimatiche per ville e giardini',
      'Zanzariere plissettate e antipolline',
      'Porte blindate isolanti per ingressi indipendenti',
    ],
    localFaq: [
      {
        question: 'Quanto costa sostituire solo le zanzariere o una porta d’ingresso a Mendrisio?',
        answer:
          'Realizziamo anche interventi singoli, dalla singola zanzariera plissettata su porta-finestra fino alla porta d’ingresso blindata ad alto isolamento. Dopo il rilievo gratuito ricevi il prezzo esatto in CHF senza minimi d’ordine.',
      },
      {
        question: 'Nel nucleo di Rancate o Mendrisio centro si possono montare finestre in PVC-alluminio?',
        answer:
          'Sì, purché il profilo esterno riprenda proporzioni e finiture compatibili con il contesto del nucleo (spesso in finitura opaca o legno-alluminio). Verifichiamo sempre in anticipo le disposizioni del quartiere presso l’Ufficio Tecnico.',
      },
      {
        question: 'In quanto tempo intervenite a Mendrisio, Stabio o in Valle di Muggio?',
        answer:
          'Trovandoci a Morbio Inferiore, a 8–10 minuti dal centro di Mendrisio, fissiamo il sopralluogo gratuito entro 24 ore lavorative e garantiamo assistenza post-posa diretta sul territorio.',
      },
    ],
    authoritativeSources: [
      {
        label: 'Città di Mendrisio — Edilizia Privata e Piani Regolatori di Quartiere',
        description: 'Informazioni ufficiali sui regolamenti comunali dei quartieri aggregati e notifiche di posa.',
        url: 'https://www.mendrisio.ch/',
      },
      {
        label: 'Programma Edifici Canton Ticino — Incentivi per il risanamento energetico',
        description: 'Criteri cantonali ufficiali per accedere a sussidi sulla sostituzione dei serramenti in Ticino.',
        url: 'https://www4.ti.ch/dt/da/spaas/ufficio-energia/incentivi',
      },
    ],
    gbpConfig: {
      primaryCategory: 'Servizio di installazione finestre',
      serviceArea: 'Mendrisio (6850), Rancate (6862), Capolago (6825), Stabio (6855), Riva San Vitale (6826), Valle di Muggio',
      napEntity: 'Preventivi Casa Ticino — Connect & Create di G. Sestito',
      napLocation: '6834 Morbio Inferiore (TI), Svizzera',
      directories: [
        {
          name: 'local.ch',
          purpose: 'Allineamento profilo aziendale svizzero per il distretto di Mendrisio con indirizzo verificato.',
          url: 'https://www.local.ch/it',
        },
        {
          name: 'search.ch',
          purpose: 'Conferma coerenza NAP (Nome, Indirizzo 6834 Morbio Inferiore, Email) per il Mendrisiotto.',
          url: 'https://www.search.ch/',
        },
      ],
    },
  },
];
