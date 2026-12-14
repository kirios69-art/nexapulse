export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  focus: string;
  featured?: boolean;
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  timeframe: string;
}

export interface TestimonialSlot {
  id: string;
  sector: string;
  location: string;
  quotePlaceholder: string;
  authorPlaceholder: string;
  outcomePlaceholder: string;
}

export interface FaqItem {
  id: string;
  topic: string;
  question: string;
  answer: string;
}

export const BRAND_INFO = {
  name: 'NEXAPULSE',
  payoff: 'STRATEGY • CONTENT • RESULTS',
  founder: 'Andrea Finessi',
  role: 'Digital Marketing Specialist & Social Media Manager',
  email: 'andrea@nexapulse.it',
  website: 'https://nexapulse.it',
  phoneDisplay: '+39 392 352 1136',
  phoneHref: 'tel:+393923521136',
  addressLine1: 'Via Murri 48/B',
  addressLine2: '25069 Villa Carcina (BS)',
  fullAddress: 'Via Murri 48/B, 25069 Villa Carcina (BS)',
} as const;

export const HERO_METRICS = [
  {
    index: '01',
    label: 'Approccio data-driven',
    detail: 'Decisioni guidate da analisi, tracciamento e KPI reali',
  },
  {
    index: '02',
    label: 'Strategia su misura',
    detail: 'Piani calibrati su PMI, professionisti e realtà locali',
  },
  {
    index: '03',
    label: 'Ecosistema integrato',
    detail: 'Social media, advertising e funnel connessi tra loro',
  },
  {
    index: '04',
    label: 'Brescia & Provincia',
    detail: 'Consulenza diretta sul territorio e supporto continuativo',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'social-media-management',
    number: '01',
    title: 'Social Media Management',
    description:
      'Gestione completa dei profili social, piano editoriale, pubblicazione contenuti, monitoraggio e crescita della community.',
    focus: 'Presenza costante · Piano editoriale · Community',
    featured: true,
  },
  {
    id: 'digital-marketing-strategy',
    number: '02',
    title: 'Digital Marketing Strategy',
    description:
      'Definizione di strategie digitali personalizzate basate su obiettivi, dati e posizionamento del brand.',
    focus: 'Analisi competitiva · Roadmap · Posizionamento',
    featured: true,
  },
  {
    id: 'advertising',
    number: '03',
    title: 'Advertising',
    description:
      'Campagne Meta Ads, Instagram Ads e Google Ads orientate alla generazione di contatti e vendite.',
    focus: 'Meta Ads · Google Ads · ROI tracciato',
  },
  {
    id: 'content-marketing',
    number: '04',
    title: 'Content Marketing',
    description:
      'Creazione di contenuti strategici in grado di aumentare visibilità, autorevolezza e conversioni.',
    focus: 'Copywriting · Direzione visiva · Autorevolezza',
  },
  {
    id: 'lead-generation',
    number: '05',
    title: 'Lead Generation',
    description:
      "Implementazione di funnel e processi per l'acquisizione continuativa di nuovi clienti.",
    focus: 'Funnel · Landing page · Qualificazione lead',
  },
  {
    id: 'consulenza-digitale',
    number: '06',
    title: 'Consulenza Digitale',
    description:
      'Affiancamento strategico per migliorare presenza online, processi e performance marketing.',
    focus: 'Audit · Affiancamento 1:1 · Ottimizzazione',
  },
];

export const WHY_CHOOSE_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'Strategia prima degli strumenti',
    description:
      'Ogni canale, formato o inserzione nasce solo dopo aver definito posizionamento, pubblico target e obiettivi commerciali misurabili.',
  },
  {
    number: '02',
    title: 'Focus sui risultati',
    description:
      'Meno metriche di vanità, più attenzione a contatti qualificati, costo per acquisizione e ritorno concreto sul budget investito.',
  },
  {
    number: '03',
    title: 'Approccio personalizzato',
    description:
      'Nessun pacchetto preconfezionato: ogni progetto rispecchia le risorse, i margini e il mercato specifico della tua attività.',
  },
  {
    number: '04',
    title: 'Supporto continuo',
    description:
      'Un interlocutore unico e diretto, presente con report chiari, confronti periodici e aggiustamenti tempestivi in corso d’opera.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Analisi',
    summary:
      'Audit completo della presenza digitale attuale, analisi dei competitor locali e nazionali, verifica dei tracciamenti e ascolto degli obiettivi aziendali.',
    deliverables: [
      'Audit profili social e sito web',
      'Analisi domanda e competitor',
      'Definizione target e metriche chiave',
    ],
    timeframe: 'Settimana 1',
  },
  {
    number: '02',
    title: 'Strategia',
    summary:
      'Progettazione dell’architettura strategica: scelta dei canali prioritari, messaggi chiave, piano editoriale, struttura del funnel e allocazione del budget.',
    deliverables: [
      'Piano strategico operativo',
      'Linee guida editoriali e di tono',
      'Struttura campagne e funnel di acquisizione',
    ],
    timeframe: 'Settimana 2',
  },
  {
    number: '03',
    title: 'Implementazione',
    summary:
      'Messa a terra operativa: produzione e programmazione dei contenuti, configurazione dei tracciamenti di conversione e attivazione delle campagne pubblicitarie.',
    deliverables: [
      'Produzione e pubblicazione contenuti',
      'Setup Meta Ads / Google Ads e tracking',
      'Attivazione pagine e moduli lead generation',
    ],
    timeframe: 'Settimane 3–4',
  },
  {
    number: '04',
    title: 'Ottimizzazione',
    summary:
      'Monitoraggio continuo delle performance, test A/B su creatività e audience, riallocazione del budget sui segmenti più redditizi e reportistica trasparente.',
    deliverables: [
      'Analisi dati settimanale e mensile',
      'Ottimizzazione costo per contatto (CPL)',
      'Call di allineamento e scaling progressivo',
    ],
    timeframe: 'Ciclo continuo mensile',
  },
];

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'slot-pmi',
    sector: 'PMI & Manifattura',
    location: 'Brescia e provincia',
    quotePlaceholder:
      'Spazio riservato alla testimonianza del cliente: descrizione del punto di partenza, del cambio di approccio strategico e dell’impatto sul flusso di richieste commerciali.',
    authorPlaceholder: 'Nome Cognome · Ruolo aziendale, Ragione Sociale',
    outcomePlaceholder: 'Risultato misurabile · Es. incremento contatti B2B nel trimestre',
  },
  {
    id: 'slot-studio',
    sector: 'Studio Professionale',
    location: 'Lombardia',
    quotePlaceholder:
      'Spazio riservato alla testimonianza del professionista: chiarezza nella comunicazione, gestione puntuale dei canali social e qualità delle consulenze generate.',
    authorPlaceholder: 'Nome Cognome · Titolare / Partner, Nome Studio',
    outcomePlaceholder: 'Risultato misurabile · Es. agenda appuntamenti e autorevolezza locale',
  },
  {
    id: 'slot-retail',
    sector: 'Attività Locale & Servizi',
    location: 'Valle Trompia / Brescia',
    quotePlaceholder:
      'Spazio riservato alla testimonianza del cliente: sinergia tra contenuti territoriali, campagne Meta Ads geolocalizzate e monitoraggio costante delle conversioni.',
    authorPlaceholder: 'Nome Cognome · Fondatore, Nome Attività',
    outcomePlaceholder: 'Risultato misurabile · Es. aumento richieste preventivo e traffico qualificato',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-costi',
    topic: 'Costi',
    question: 'Come vengono definiti i costi dei servizi e dei piani mensili?',
    answer:
      'Non applico listini rigidi uguali per tutti: il preventivo dipende dagli obiettivi, dal numero di canali da gestire, dal volume di contenuti e dalla complessità delle campagne. Dopo la prima chiamata conoscitiva ricevi una proposta trasparente con attività incluse, tempistiche e investimento mensile o progettuale chiaro.',
  },
  {
    id: 'faq-tempi',
    topic: 'Tempi',
    question: 'Dopo quanto tempo si iniziano a vedere risultati concreti?',
    answer:
      'Dipende dal mix di attività. Le campagne di advertising orientate alla lead generation iniziano a raccogliere dati e prime richieste già nelle prime 2–4 settimane. Il posizionamento organico, la crescita della community e l’ottimizzazione stabile del costo per contatto si consolidano generalmente tra il 2° e il 4° mese.',
  },
  {
    id: 'faq-gestione-social',
    topic: 'Gestione social',
    question: 'Cosa comprende operativamente la gestione dei profili social?',
    answer:
      'Il servizio include la definizione del piano editoriale mensile, la creazione e il copywriting dei contenuti, la pianificazione e pubblicazione, il monitoraggio dei commenti e dei messaggi chiave, oltre a un report mensile con analisi dei dati e indicazioni strategiche per il mese successivo.',
  },
  {
    id: 'faq-campagne',
    topic: 'Campagne pubblicitarie',
    question: 'Il budget pubblicitario per Meta Ads e Google Ads è incluso nel compenso?',
    answer:
      'No, il budget destinato alle piattaforme pubblicitarie (Meta o Google) rimane sempre separato e viene addebitato direttamente sul tuo account pubblicitario aziendale. Questo garantisce la massima trasparenza sui costi reali e la piena proprietà dei dati storici e delle audience raccolte.',
  },
  {
    id: 'faq-consulenza',
    topic: 'Consulenza',
    question: 'Come si svolge la consulenza iniziale e il supporto continuativo?',
    answer:
      'La prima call esplorativa serve ad analizzare la situazione attuale, individuare i colli di bottiglia e valutare se esistono le condizioni per collaborare efficacemente. Se avviamo il progetto, lavori direttamente con me attraverso incontri programmati in presenza a Brescia/Villa Carcina o online, senza passaggi intermedi.',
  },
];
