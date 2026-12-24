// src/data/labData.ts
// Central content file for CNERLab@BMSIT (https://cnerlab.github.io)
// Add new team members, publications, or projects directly to the arrays below.

import {
  LabInfo,
  GalleryPhoto,
  ResearchTheme,
  WorkflowStage,
  LabProject,
  StudentTopic,
  Publication,
  FacilityItem,
  TeamMember,
  Collaborator,
} from '../types';

export const LAB_INFO: LabInfo = {
  shortName: 'CNERLab',
  fullName: 'Computational Neuroscience and Engineering Research Laboratory',
  tagline: 'Bridging Computational Neuroscience, AI, and Embedded Neurotechnology',
  establishedYear: 2024,
  department: 'Department of Electronics and Communication Engineering',
  institution: 'BMS Institute of Technology and Management',
  institutionShort: 'BMSIT&M',
  room: 'Room A220',
  addressLines: [
    'Room A220, Department of Electronics and Communication Engineering',
    'BMS Institute of Technology & Management',
    'Avalahalli, Yelahanka, Bengaluru - 560119, Karnataka, India',
  ],
  email: 'cnerlab@gmail.com',
  githubUrl: 'https://github.com/cnerlab',
  websiteUrl: 'https://cnerlab.github.io',
  collegeUrl: 'https://bmsit.ac.in',
  scholarUrl: 'https://scholar.google.com/citations?user=UkBQLOAAAAAJ',
  aboutSummary:
    'Established in 2024 at the Department of Electronics and Communication Engineering (Room A220), BMS Institute of Technology and Management, the Computational Neuroscience and Engineering Research Laboratory (CNERLab@BMSIT) investigates the relationship between brain activity, cognitive processes, and electroencephalography (EEG) signals. By integrating advanced signal processing, machine learning, and embedded systems design, the laboratory bridges fundamental neuroscience with translational neurotechnology.',
  vision:
    'To advance computational neuroscience and neuroengineering through end-to-end research—from neural signal acquisition and deep learning algorithms to portable embedded hardware—for assistive brain–computer interfaces, diagnostic tools, and real-time brain state monitoring.',
  coreObjectives: [
    'Study the correlation between neural activity, cognition, and measurable EEG signals.',
    'Develop robust signal processing frameworks for accurate interpretation of neural data.',
    'Design machine learning and deep learning models for classification, prediction, and anomaly detection.',
    'Build portable, embedded hardware platforms for real-time brain signal acquisition and edge inference.',
    'Enable brain–computer interface (BCI) applications for assistive technologies and clinical diagnostics.',
  ],
  fundamentalResearch: [
    'Neural signal modeling and characterization',
    'Brain rhythm analysis',
    'Cognitive state decoding',
    'Neural biomarkers for neurological abnormalities',
  ],
  appliedResearch: [
    'Brain–Computer Interface (BCI) systems',
    'Portable EEG-based diagnostic tools',
    'Embedded AI solutions for neuro-signal processing',
    'Real-time brain state monitoring systems',
  ],
};

export const LAB_GALLERY: GalleryPhoto[] = [
  {
    id: 'photo-1',
    src: '/images/hero-eeg-recording.jpg',
    title: 'Real-Time EEG Acquisition & Brain Topography',
    caption: 'Live multi-channel EEG recording and topographic mapping workstation at CNERLab (Room A220).',
  },
  {
    id: 'photo-2',
    src: '/images/lab-recording-room.jpg',
    title: 'Dedicated EEG Recording & Stimulus Room',
    caption: 'Controlled acoustic recording space equipped with visual stimulus display and EEG acquisition setups.',
  },
  {
    id: 'photo-3',
    src: '/images/lab-main-bay.jpg',
    title: 'Hardware Prototyping & Research Bay',
    caption: 'Collaborative student workspace, ESD hardware benches, and instrumentation bay inside Room A220.',
  },
  {
    id: 'photo-4',
    src: '/images/lab-entrance.jpg',
    title: 'CNERLab @ BMSIT&M — Room A220',
    caption: 'Laboratory entrance in the Department of Electronics & Communication Engineering with VGST grant recognition.',
  },
  {
    id: 'photo-5',
    src: '/images/lab-ieee-embs.jpg',
    title: 'IEEE EMBS & Neuroengineering Activities',
    caption: 'Interdisciplinary biomedical engineering experiments and IEEE EMBS academic initiatives.',
  },
];

export const RESEARCH_THEMES: ResearchTheme[] = [
  {
    id: 'bci',
    title: 'Brain–Computer Interfaces (BCI)',
    shortDesc:
      'Adaptive non-invasive BCI systems combining motor imagery paradigms with error-related potentials (ErrPs) for robust real-time control.',
    fullDesc:
      'We develop closed-loop motor imagery BCIs capable of online adaptation using error-related potentials and reinforcement learning, alongside accessible, portable EEG hardware prototypes for assistive communication and mobility.',
    highlights: [
      'Motor imagery BCI with online ErrP-driven adaptation',
      'Feature extraction via SpecCSP, SVMs, deep networks, and RL',
      'Low-cost portable EEG headset and embedded BCI prototyping',
    ],
    tags: ['Motor Imagery', 'ErrP', 'SpecCSP', 'Adaptive BCI', 'Reinforcement Learning'],
    icon: 'Brain',
  },
  {
    id: 'seizure-rare-events',
    title: 'Seizure Detection & Rare Event Prediction',
    shortDesc:
      'Deep learning and long-context transformer architectures for epileptic seizure detection, pre-ictal biomarker discovery, and rare-event forecasting.',
    fullDesc:
      'We investigate time-frequency and 2D spectral representations of continuous EEG coupled with CNN, LSTM, and Transformer models to identify subtle pre-seizure signatures and predict rare neurological events.',
    highlights: [
      'Spectral transformation and 2D EEG image generation for CNNs',
      'Long-term contextual modeling with attention and Transformers',
      'Pre-seizure EEG biomarker analysis across frequency bands',
    ],
    tags: ['Epilepsy', 'Seizure Detection', 'Transformers', 'Long-Context Models', 'Biomarkers'],
    icon: 'Activity',
  },
  {
    id: 'brain-to-text',
    title: 'Real-Time Brain-to-Text Communication',
    shortDesc:
      'Low-latency neural decoding pipelines that translate speech-related EEG activity into fluent text with ErrP feedback and language models.',
    fullDesc:
      'Combining speech-related EEG feature extraction, lightweight phoneme-decoding Transformers, real-time ErrP error detection, and fine-tuned compact language models to enable assistive non-invasive communication.',
    highlights: [
      'Artifact removal and speech-related time-frequency EEG feature extraction',
      'Lightweight Transformer architectures for low-latency phoneme decoding',
      'ErrP-based feedback loops and language-model sentence refinement',
    ],
    tags: ['Brain-to-Text', 'Neural Decoding', 'Transformers', 'Speech EEG', 'Assistive Tech'],
    icon: 'MessageSquare',
  },
  {
    id: 'embedded-neurotech',
    title: 'Embedded Neurotechnology & Biomedical Signal Processing',
    shortDesc:
      'End-to-end portable hardware development from analog front-ends and PCB prototyping to real-time edge AI inference on NVIDIA Jetson and microcontrollers.',
    fullDesc:
      'Our lab translates offline neuroscience algorithms into portable electronic hardware capable of real-time acquisition, denoising, anomaly detection, and multi-modal physiological monitoring (EEG, ECG, PPG).',
    highlights: [
      'End-to-end circuit design, SMD assembly, firmware, and edge deployment',
      'Real-time denoising, ICA/wavelet artifact rejection, and spectral analysis',
      'Edge AI optimization on NVIDIA Jetson and embedded microcontroller platforms',
    ],
    tags: ['Edge AI', 'NVIDIA Jetson', 'SMD Prototyping', 'Signal Processing', 'Wearable Health'],
    icon: 'Cpu',
  },
];

export const LAB_WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: '01',
    title: 'Brain Signal Data Acquisition',
    description: 'Acquiring research- and clinical-grade human EEG signals under structured experimental protocols.',
    points: [
      'Experimental protocol design',
      '16/24/32-channel EEG acquisition',
      'Signal conditioning & monitoring',
      'Ocular & muscle artifact rejection',
    ],
  },
  {
    step: '02',
    title: 'Advanced Signal Processing',
    description: 'Extracting discriminative temporal, spectral, and spatial representations from raw physiological signals.',
    points: [
      'Denoising & bandpass filtering',
      'Time–frequency & spectral analysis',
      'Spatial filtering (SpecCSP, ICA)',
      'Statistical modeling & segmentation',
    ],
  },
  {
    step: '03',
    title: 'Machine Learning & Deep Learning',
    description: 'Training high-accuracy models for neural decoding, cognitive state classification, and rare-event forecasting.',
    points: [
      'CNN, LSTM & Transformer architectures',
      'Cognitive state & phoneme decoding',
      'Anomaly & pre-seizure prediction',
      'Model compression for real-time inference',
    ],
  },
  {
    step: '04',
    title: 'Embedded Hardware & Edge AI',
    description: 'Translating validated algorithms into portable electronic devices for practical deployment.',
    points: [
      'Circuit design & SMD PCB prototyping',
      'On-device real-time signal processing',
      'NVIDIA Jetson & MCU edge deployment',
      'Portable BCI & diagnostic prototypes',
    ],
  },
];

// ============================================================================
// PROJECTS & GRANTS
// Add new funded projects or proposals here as they are approved/started.
// ============================================================================
export const LAB_PROJECTS: LabProject[] = [
  {
    id: 'proj-vgst-bci',
    title: 'An Adaptive Motor Imagery-Based Brain–Computer Interface',
    funder: 'Vision Group on Science and Technology (VGST), KSTePS, Government of Karnataka',
    amount: '₹40 Lakhs',
    status: 'Funded',
    year: '2023 – Present',
    investigators: ['Dr. Saneesh Cleatus T', 'Dr. Thejaswini S'],
    summary:
      'Funded under the Grant for Research Excellence (GRE) by VGST, Government of Karnataka. Focuses on adaptive motor imagery BCI systems integrating error-related potential (ErrP) feedback, online classifier adaptation, and accessible EEG acquisition hardware.',
    tags: ['VGST Funded', 'Motor Imagery', 'Adaptive BCI', 'ErrP'],
  },
  {
    id: 'proj-dst-rare-event',
    title: 'Rare Event Detection and Prediction Using Long-Term Contextual Models',
    funder: 'DST–NSF Collaborative Research Proposal',
    status: 'Proposal Submitted',
    year: 'Submitted',
    investigators: ['Dr. Saneesh Cleatus T', 'Dr. Bharathi Malakreddy A'],
    collaborators: [
      'Dr. Joseph Picone (Temple University, USA)',
      'Dr. Samuel McKenzie (University of New Mexico, USA)',
    ],
    summary:
      'International collaborative research investigating long-term contextual deep learning and transformer architectures for detecting and forecasting rare neurological events such as epileptic seizures from continuous multi-channel EEG recordings.',
    tags: ['DST-NSF', 'Rare Event Detection', 'Transformers', 'Seizure Prediction'],
  },
  {
    id: 'proj-csri-b2t',
    title: 'Low-Latency Neural Decoding for Text Generation in Real-Time Brain-to-Text Communication',
    funder: 'Cognitive Science Research Initiative (CSRI), DST',
    status: 'Proposal Submitted',
    year: 'Submitted',
    investigators: ['Dr. Saneesh Cleatus T', 'Dr. Bharathi Malakreddy A'],
    summary:
      'Designing lightweight neural decoding pipelines and ErrP-assisted language model integration to convert speech-related EEG activity into fluent text with low latency for assistive communication.',
    tags: ['CSRI-DST', 'Brain-to-Text', 'Neural Decoding', 'Assistive BCI'],
  },
  {
    id: 'proj-anrf-tsn',
    title: 'Ultra Low Latency Time-Sensitive Network for Cyber Physical System Using Hardware Testbed',
    funder: 'Anusandhan National Research Foundation (ANRF)',
    status: 'Proposal Submitted',
    year: 'Submitted',
    investigators: ['Dr. Asha G H', 'Dr. Saneesh Cleatus T'],
    summary:
      'Developing an ultra-low-latency time-sensitive networking hardware testbed for deterministic communication in real-time cyber-physical and embedded systems.',
    tags: ['ANRF', 'Time-Sensitive Networking', 'Hardware Testbed', 'CPS'],
  },
];

// ============================================================================
// OPEN STUDENT PROJECT TOPICS (from CNERLab 2025 Problem Statements)
// ============================================================================
export const STUDENT_TOPICS: StudentTopic[] = [
  {
    code: 'PS1.1',
    track: 'BCI MI-ErrP',
    title: 'EEG Signal Preprocessing and Noise Reduction',
    summary: 'Implement and benchmark ICA, wavelet denoising, filtering, and baseline correction pipelines for raw EEG.',
  },
  {
    code: 'PS1.2',
    track: 'BCI MI-ErrP',
    title: 'Motor Imagery Feature Extraction using SpecCSP',
    summary: 'Implement and optimize Spectrally Weighted Common Spatial Patterns (SpecCSP) for left/right motor imagery separability.',
  },
  {
    code: 'PS1.3',
    track: 'BCI MI-ErrP',
    title: 'Design and Implementation of a Motor Imagery Classifier',
    summary: 'Evaluate SVM, LDA, and neural classifiers with feature selection on motor imagery EEG datasets.',
  },
  {
    code: 'PS1.4',
    track: 'BCI MI-ErrP',
    title: 'Development of an Error-Related Potential (ErrP) Detector',
    summary: 'Build a real-time ErrP detector with high sensitivity and specificity for closed-loop BCI error correction.',
  },
  {
    code: 'PS1.5',
    track: 'BCI MI-ErrP',
    title: 'Simulation of Online BCI Adaptation using Reinforcement Learning',
    summary: 'Use RL with ErrP feedback to dynamically adapt motor imagery classifier parameters during online sessions.',
  },
  {
    code: 'PS1.6',
    track: 'BCI MI-ErrP',
    title: 'Design and Development of a Low-Cost EEG Headset Prototype',
    summary: 'Prototype an accessible EEG acquisition headset and benchmark signal quality against commercial systems.',
  },
  {
    code: 'PS2.1',
    track: 'Rare Event Detection',
    title: 'EEG Signal Preprocessing & Time-Frequency Feature Extraction',
    summary: 'Extract Hjorth parameters, band powers (Delta–Gamma), and spectral entropy for seizure classification.',
  },
  {
    code: 'PS2.2',
    track: 'Rare Event Detection',
    title: '2D Image Generation from EEG Data for CNN Input',
    summary: 'Convert time-sliced EEG into spectrograms, channel correlation matrices, and mutual information maps.',
  },
  {
    code: 'PS2.3',
    track: 'Rare Event Detection',
    title: 'CNN-Based Seizure Classification',
    summary: 'Train and evaluate convolutional networks on 2D EEG representations using benchmark clinical corpora (e.g., TUH EEG).',
  },
  {
    code: 'PS2.4',
    track: 'Rare Event Detection',
    title: 'LSTM-Based Seizure Detection',
    summary: 'Model sequential temporal patterns in EEG for continuous epileptic seizure detection.',
  },
  {
    code: 'PS2.5',
    track: 'Rare Event Detection',
    title: 'Transformer-Based Seizure Detection',
    summary: 'Apply attention-based Transformer architectures to capture long-range dependencies in EEG recordings.',
  },
  {
    code: 'PS2.6',
    track: 'Rare Event Detection',
    title: 'Analysis of Pre-Seizure EEG Signatures',
    summary: 'Statistically identify spectral power, coherence, and slowing biomarkers preceding seizure onset.',
  },
  {
    code: 'PS3.1',
    track: 'Brain-to-Text',
    title: 'Artifact Removal and Signal Enhancement for Speech EEG',
    summary: 'Develop denoising pipelines targeting substantial SNR gains on speech-related EEG signals.',
  },
  {
    code: 'PS3.2',
    track: 'Brain-to-Text',
    title: 'Feature Extraction for Speech-Related EEG Signals',
    summary: 'Identify discriminative time-frequency and coherence features correlated with speech production.',
  },
  {
    code: 'PS3.3',
    track: 'Brain-to-Text',
    title: 'Lightweight Transformer Model for Phoneme Decoding',
    summary: 'Design a low-latency Transformer architecture mapping EEG features directly to phonemes.',
  },
  {
    code: 'PS3.4',
    track: 'Brain-to-Text',
    title: 'Real-Time Error Detection Using ErrPs in Text Decoding',
    summary: 'Detect ErrPs during text output to trigger real-time decoding corrections.',
  },
  {
    code: 'PS3.5',
    track: 'Brain-to-Text',
    title: 'Language Model Integration for Decoded Text Fluency',
    summary: 'Fine-tune compact language models to refine decoded phoneme sequences into grammatical sentences.',
  },
];

// ============================================================================
// PUBLICATIONS
// Add new journal papers, conference papers, or preprints here as published.
// ============================================================================
export const PUBLICATIONS_DATA: Publication[] = [
  {
    id: 'pub-2023-spmb',
    title: 'Transformers for Modeling Long-Term Dependencies in Time Series Data: A Review',
    authors: ['Saneesh Thundiyil', 'S. S. Shalamzari', 'Joseph Picone', 'Samuel McKenzie'],
    venue: '2023 IEEE Signal Processing in Medicine and Biology Symposium (SPMB), pp. 1–5. IEEE',
    venueShort: 'IEEE SPMB',
    year: 2023,
    type: 'Conference',
    url: 'https://scholar.google.com/citations?user=UkBQLOAAAAAJ',
    tags: ['Transformers', 'Time Series', 'Long-Term Dependencies', 'EEG', 'Review'],
    bibtex: `@inproceedings{thundiyil2023transformers,
  title={Transformers for Modeling Long-Term Dependencies in Time Series Data: A Review},
  author={Thundiyil, Saneesh and Shalamzari, S. S. and Picone, Joseph and McKenzie, Samuel},
  booktitle={2023 IEEE Signal Processing in Medicine and Biology Symposium (SPMB)},
  pages={1--5},
  year={2023},
  organization={IEEE}
}`,
  },
  {
    id: 'pub-2022-ieib',
    title: 'Epileptic Seizure Detection Using Spectral Transformation and Convolutional Neural Networks',
    authors: ['Saneesh Cleatus T', 'M. Thungamani'],
    venue: 'Journal of The Institution of Engineers (India): Series B, 103(4), 1115–1125',
    venueShort: 'IEI Series B',
    year: 2022,
    type: 'Journal',
    url: 'https://scholar.google.com/citations?user=UkBQLOAAAAAJ',
    tags: ['Epileptic Seizure Detection', 'Spectral Transformation', 'CNN', 'EEG'],
    bibtex: `@article{cleatus2022epileptic,
  title={Epileptic seizure detection using spectral transformation and convolutional neural networks},
  author={Cleatus, T. S. and Thungamani, M.},
  journal={Journal of The Institution of Engineers (India): Series B},
  volume={103},
  number={4},
  pages={1115--1125},
  year={2022},
  publisher={Springer}
}`,
  },
];

// ============================================================================
// FACILITIES & INFRASTRUCTURE (Real Lab Equipment)
// ============================================================================
export const LAB_FACILITIES: FacilityItem[] = [
  {
    id: 'fac-mitsar',
    name: '24/32-Channel Mitsar / SmartBCI EEG Acquisition System',
    category: 'EEG Acquisition',
    location: 'Room A220 — Neural Recording Station',
    description:
      'Clinical- and research-grade multi-channel EEG acquisition system supporting real-time topographic brain mapping, diagnostic research, and high-resolution BCI studies.',
    specs: [
      '24 / 32 active EEG channels with standard 10–20 caps',
      'Real-time multi-channel waveform & brain topography visualization',
      'High-resolution ADC with low-noise signal acquisition',
      'Supports real-time streaming for Python and MATLAB analysis',
    ],
    imageUrl: '/images/equip-smartcap.jpg',
  },
  {
    id: 'fac-openbci',
    name: 'OpenBCI 16-Channel Modular EEG System',
    category: 'EEG Acquisition',
    location: 'Room A220 — BCI Prototyping Bay',
    description:
      'Open-source, modular 16-channel Ultracortex biosensing platform ideal for rapid BCI prototyping, motor imagery paradigms, and student neurotechnology experiments.',
    specs: [
      '16-channel Cyton + Daisy modular biosensing platform',
      'Ultracortex Mark IV headset with dry/gel electrode support',
      'Open-source SDK & Lab Streaming Layer (LSL) compatibility',
      'Flexible integration with custom embedded BCI hardware',
    ],
    imageUrl: '/images/equip-openbci.jpg',
  },
  {
    id: 'fac-recording-room',
    name: 'Dedicated EEG Recording & Visual Stimulus Room',
    category: 'Lab Space',
    location: 'Room A220 — Inner Recording Suite',
    description:
      'Controlled, low-distraction human subject recording room equipped with a 65" UHD visual stimulation display for evoked potential, motor imagery, and cognitive decoding experiments.',
    specs: [
      'Controlled indoor acoustic & lighting environment',
      '65" UHD display for visual cue & BCI stimulus delivery',
      'Dedicated participant seating and acquisition desk',
      'On-site EEG cap fitting and impedance check setup',
    ],
    imageUrl: '/images/lab-recording-room.jpg',
  },
  {
    id: 'fac-gpu-workstations',
    name: 'High-Performance GPU Computing Workstations',
    category: 'Computing',
    location: 'Room A220 — Compute Cluster Desk',
    description:
      'Dell Precision and HP workstations powered by NVIDIA GPUs for training deep neural networks, time-series transformers, and running real-time EEG visualization and signal processing pipelines.',
    specs: [
      'Dell Precision & HP workstations with NVIDIA GPUs',
      'Dual-monitor analysis and MATLAB / Python / PyTorch stack',
      'High-speed local storage for large multi-subject EEG corpora',
      'Real-time signal visualization and model validation',
    ],
    imageUrl: '/images/equip-workstation-2.jpg',
  },
  {
    id: 'fac-smd-workbench',
    name: 'ESD SMD Soldering & Electronics Prototyping Workbench',
    category: 'Hardware & Edge AI',
    location: 'Room A220 — Hardware Bay',
    description:
      'Full ESD-protected surface-mount device (SMD) soldering, hot-air rework, and electronic circuit testing bench supporting end-to-end custom biomedical hardware fabrication.',
    specs: [
      'ESD-safe prototyping bench with overhead task illumination',
      'Temperature-controlled SMD soldering & hot-air rework stations',
      'PCB holder, precision tools, and hardware test instruments',
      'Analog Discovery Studio for mixed-signal circuit debugging',
    ],
    imageUrl: '/images/equip-soldering.jpg',
  },
  {
    id: 'fac-edge-ai',
    name: 'Edge AI & Embedded Development Platforms',
    category: 'Hardware & Edge AI',
    location: 'Room A220 — Edge Systems Rack',
    description:
      'Modern edge-computing and embedded platforms—including NVIDIA Jetson Xavier kits, Arduino Edge Control, Raspberry Pi, and ESP32 modules—for deploying low-latency neural inference on portable devices.',
    specs: [
      'NVIDIA Jetson Xavier NX edge-AI developer kits',
      'Digilent Analog Discovery Studio & Arduino Edge Control',
      'Raspberry Pi, ESP32, and Arduino embedded prototyping kits',
      'Supports real-time on-device EEG inference and telemetry',
    ],
    imageUrl: '/images/equip-jetson.jpg',
  },
];

// ============================================================================
// TEAM MEMBERS
// Add PhD scholars, PG/UG researchers, and alumni to TEAM_MEMBERS as populated.
// ============================================================================
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-saneesh',
    name: 'Dr. Saneesh Cleatus T',
    role: 'Lab Head & Principal Investigator',
    category: 'Faculty',
    department: 'Department of Electronics & Communication Engineering',
    affiliation: 'BMS Institute of Technology & Management',
    bio: 'Heads CNERLab@BMSIT and leads research in computational neuroscience, EEG signal processing, adaptive brain–computer interfaces, deep learning for rare event prediction, and embedded neurotechnology.',
    interests: [
      'Computational Neuroscience',
      'Brain–Computer Interfaces',
      'EEG Signal Processing',
      'Deep Learning & Transformers',
      'Embedded AI',
    ],
    imageUrl: '/images/team-saneesh.jpg',
    email: 'cnerlab@gmail.com',
    googleScholar: 'https://scholar.google.com/citations?user=UkBQLOAAAAAJ',
    github: 'https://github.com/cnerlab',
  },
  {
    id: 'tm-thejaswini',
    name: 'Dr. Thejaswini S',
    role: 'Faculty Mentor & Co-Investigator',
    category: 'Faculty',
    department: 'Department of Electronics & Communication Engineering',
    affiliation: 'BMS Institute of Technology & Management',
    bio: 'Mentors student researchers at CNERLab@BMSIT and serves as Co-Investigator on the VGST-funded Adaptive Motor Imagery Brain–Computer Interface research project.',
    interests: [
      'Brain–Computer Interfaces',
      'Biomedical Signal Processing',
      'Machine Learning',
      'Embedded Systems',
    ],
    email: 'cnerlab@gmail.com',
  },
  {
    id: 'tm-asha',
    name: 'Dr. Asha G H',
    role: 'Faculty Mentor & Research Member',
    category: 'Faculty',
    department: 'Department of Electronics & Communication Engineering',
    affiliation: 'BMS Institute of Technology & Management',
    bio: 'Mentors research teams at CNERLab@BMSIT and leads work in ultra-low-latency time-sensitive networking for cyber-physical systems and collaborative biomedical research initiatives.',
    interests: [
      'Time-Sensitive Networking',
      'Cyber-Physical Systems',
      'Embedded Hardware Testbeds',
      'Biomedical Systems',
    ],
    email: 'cnerlab@gmail.com',
  },
];

// ============================================================================
// FACULTY COLLABORATORS
// ============================================================================
export const COLLABORATORS: Collaborator[] = [
  {
    id: 'collab-sumati',
    name: 'Dr. Sumati Thareja',
    role: 'Faculty Collaborator',
    affiliation: 'Dept. of Mathematics, BMS Institute of Technology & Management',
    area: 'Applied Mathematics, Optimal Transport & Mathematical Signal Analysis',
  },
  {
    id: 'collab-hanumantharaju',
    name: 'Dr. M C Hanumantharaju',
    role: 'Faculty Collaborator (Professor)',
    affiliation: 'Dept. of ECE, BMS Institute of Technology & Management',
    area: 'ASIC/FPGA Image Processing, RTL Design, Computer Vision & Digital IC Synthesis',
  },
  {
    id: 'collab-sowmyashree',
    name: 'Dr. Sowmyashree M S',
    role: 'Faculty Collaborator (Associate Professor)',
    affiliation: 'Dept. of ECE, BMS Institute of Technology & Management',
    area: 'Brain–Computer Interfaces (BCI), VLSI & Embedded Systems, Wireless Sensors',
  },
  {
    id: 'collab-thyagraj',
    name: 'Dr. Thyagraj T',
    role: 'Faculty Collaborator (Assistant Professor)',
    affiliation: 'Dept. of ECE, BMS Institute of Technology & Management',
    area: 'Artificial Intelligence, Quantum Computing & Antenna Design',
  },
  {
    id: 'collab-chandraprabha',
    name: 'Prof. Chandra Prabha R',
    role: 'Faculty Collaborator (Assistant Professor)',
    affiliation: 'Dept. of ECE, BMS Institute of Technology & Management',
    area: 'Machine Learning & Deep Learning',
  },
];
