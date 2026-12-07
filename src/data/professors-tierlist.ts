export type ProfessorTier = 'S' | 'A' | 'B' | 'C';
export type ProfessorDifficulty = 'Fácil' | 'Intermedio' | 'Avanzado';
export type ProfessorSeniority = 'nuevo' | 'antiguo';

export interface StudentReview {
  id: string;
  author: string;
  cycle: string;
  course: string;
  rating: number;
  difficulty: ProfessorDifficulty;
  allowsPlagiarism: boolean; // true = "Sí", false = "No"
  tierVote: ProfessorTier;
  comment: string;
  helpfulCount: number;
  date: string;
}

export interface TierListProfessor {
  id: string;
  full_name: string;
  handle: string;
  initials: string;
  avatarUrl: string;
  faculty: string;
  career: string;
  courses: string[];
  nrc?: string;
  classroom?: string;
  campus: string;
  seniority: ProfessorSeniority;
  yearsExperience: number;
  tier: ProfessorTier;
  difficulty: ProfessorDifficulty;
  allowsPlagiarism: boolean;
  rating: number;
  bio: string;
  reviews: StudentReview[];
}

export const initialProfessorsTierList: TierListProfessor[] = [
  {
    id: 'rolando-zapata-maravi',
    full_name: 'Rolando Roger Zapata Maraví',
    handle: '@rzapata.uc',
    initials: 'RZ',
    avatarUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjVhF8M5qR2KL_FJBca6rLVS_Pyx3kSYLlNioggmn04WwDZz5Y1g=s88-w88-h88-c-k-no',
    faculty: 'Ingeniería',
    career: 'Ing. de Sistemas',
    courses: ['Matemática Discreta 2'],
    nrc: 'NRC 30252',
    classroom: 'Aula HS03 / I401',
    campus: 'Huancayo',
    seniority: 'antiguo',
    yearsExperience: 8,
    tier: 'S',
    difficulty: 'Avanzado',
    allowsPlagiarism: false,
    rating: 4.8,
    bio: 'Docente de Matemática Discreta 2 (NRC 30252 · HS03 / I401). Explica paso a paso con rigor lógico y evalúa procedimiento completo.',
    reviews: [
      {
        id: 'rev-rz-1',
        author: 'Estudiante Sistemas',
        cycle: 'Ciclo IV',
        course: 'Matemática Discreta 2',
        rating: 5,
        difficulty: 'Avanzado',
        allowsPlagiarism: false,
        tierVote: 'S',
        comment: 'Sé el primero en dejar un consejo detallado sobre sus consolidados C1/C2 y parciales.',
        helpfulCount: 12,
        date: '2026-12-06',
      },
    ],
  },
  {
    id: 'gino-taipe-miranda',
    full_name: 'Gino Joel Taipe Miranda',
    handle: '@gtaipe.uc',
    initials: 'GT',
    avatarUrl: 'https://media.licdn.com/dms/image/v2/D4E03AQGwTrCQFgbM6A/profile-displayphoto-shrink_200_200/B4EZdLLXqTG4Ac-/0/1749312961822?e=2147483647&v=beta&t=bf_bplS1DLEZpg3XdLHdmtZtXHahU_Zgq-kiTAQWDvk',
    faculty: 'Ingeniería',
    career: 'Ing. de Sistemas',
    courses: ['Diseño Web'],
    nrc: 'NRC 30237',
    classroom: 'Aula J301',
    campus: 'Huancayo',
    seniority: 'antiguo',
    yearsExperience: 6,
    tier: 'S',
    difficulty: 'Intermedio',
    allowsPlagiarism: false,
    rating: 4.7,
    bio: 'Docente de Diseño Web (NRC 30237 · Aula J301). Enfoque práctico en maquetación, proyectos funcionales y entregas puntuales.',
    reviews: [
      {
        id: 'rev-gt-1',
        author: 'Estudiante Sistemas',
        cycle: 'Ciclo IV',
        course: 'Diseño Web',
        rating: 5,
        difficulty: 'Intermedio',
        allowsPlagiarism: false,
        tierVote: 'S',
        comment: 'Comparte qué tecnologías pide en sus proyectos y qué tan estricto es revisando código.',
        helpfulCount: 9,
        date: '2026-12-06',
      },
    ],
  },
  {
    id: 'efrain-nunez-villazana',
    full_name: 'Efraín Núñez Villazana',
    handle: '@enunez.uc',
    initials: 'EN',
    avatarUrl: 'https://ctivitae.concytec.gob.pe/appDirectorioCTI/UploadFotoPath.do?tipo=visualizar_archivo&id_investigador=410228&ruta=/documents/docInvestigadores/410228/imagenes/CENV%205.jpeg&content_type=image/jpeg',
    faculty: 'Ingeniería',
    career: 'Ing. de Sistemas',
    courses: ['Matemática Superior'],
    nrc: 'NRC 31118',
    classroom: 'Aula D401 / D502',
    campus: 'Huancayo',
    seniority: 'antiguo',
    yearsExperience: 10,
    tier: 'A',
    difficulty: 'Intermedio',
    allowsPlagiarism: false,
    rating: 4.5,
    bio: 'Docente de Matemática Superior (NRC 31118 · Aulas D401 / D502). Base sólida en álgebra, funciones y resolución de ejercicios en pizarra.',
    reviews: [
      {
        id: 'rev-en-1',
        author: 'Estudiante UC',
        cycle: 'Ciclo II',
        course: 'Matemática Superior',
        rating: 5,
        difficulty: 'Intermedio',
        allowsPlagiarism: false,
        tierVote: 'A',
        comment: 'Deja tu reseña sobre sus prácticas calificadas y nivel de dificultad en examen.',
        helpfulCount: 7,
        date: '2026-12-06',
      },
    ],
  },
  {
    id: 'jose-galarza-linares',
    full_name: 'José Eduardo Galarza Linares',
    handle: '@jgalarza.uc',
    initials: 'JG',
    avatarUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjUjvxKSm5uYjGT6QzIAAoYUeKx1na_KQiSMI5KWsfLvc03flxk=s88-w88-h88-c-k-no',
    faculty: 'Ingeniería',
    career: 'Ing. de Sistemas',
    courses: ['Física Electromagnética'],
    nrc: 'NRC 48679',
    classroom: 'Aula H201',
    campus: 'Huancayo',
    seniority: 'nuevo',
    yearsExperience: 2,
    tier: 'A',
    difficulty: 'Avanzado',
    allowsPlagiarism: false,
    rating: 4.4,
    bio: 'Docente de Física Electromagnética (NRC 48679 · Aula H201). Sesiones nocturnas enfocadas en problemas aplicados y leyes de Maxwell.',
    reviews: [
      {
        id: 'rev-jg-1',
        author: 'Estudiante UC',
        cycle: 'Ciclo IV',
        course: 'Física Electromagnética',
        rating: 4,
        difficulty: 'Avanzado',
        allowsPlagiarism: false,
        tierVote: 'A',
        comment: 'Agrega tu experiencia sobre sus laboratorios, formularios y exámenes.',
        helpfulCount: 6,
        date: '2026-12-06',
      },
    ],
  },
  {
    id: 'lucio-castro-limache',
    full_name: 'Lucio Alberto Castro Limache',
    handle: '@lcastro.uc',
    initials: 'LC',
    avatarUrl: 'https://yt3.googleusercontent.com/ytc/AIdro_mE5ZPS9V2iPujSic4YeRcKCRCcdx4coZ-Tlsta_man2Hw=s900-c-k-c0x00ffffff-no-rj',
    faculty: 'Ingeniería',
    career: 'Ing. de Sistemas',
    courses: ['Álgebra Lineal y Geometría Analítica'],
    nrc: 'NRC 48971',
    classroom: 'Sala Meet',
    campus: 'A Distancia',
    seniority: 'antiguo',
    yearsExperience: 7,
    tier: 'A',
    difficulty: 'Intermedio',
    allowsPlagiarism: false,
    rating: 4.6,
    bio: 'Docente de Álgebra Lineal y Geometría Analítica (NRC 48971 · Sala Meet). Clases virtuales síncronas sobre matrices, vectores y transformaciones.',
    reviews: [
      {
        id: 'rev-lc-1',
        author: 'Estudiante UC',
        cycle: 'Ciclo III',
        course: 'Álgebra Lineal y Geometría Analítica',
        rating: 5,
        difficulty: 'Intermedio',
        allowsPlagiarism: false,
        tierVote: 'A',
        comment: 'Cuéntanos cómo evalúa en Sala Meet y si recomienda algún libro o software.',
        helpfulCount: 8,
        date: '2026-12-06',
      },
    ],
  },
  {
    id: 'eben-cajahuanca-quijada',
    full_name: 'Eben Rosell Cajahuanca Quijada',
    handle: '@ecajahuanca.uc',
    initials: 'EC',
    avatarUrl: 'https://randomuser.me/api/portraits/men/75.jpg',
    faculty: 'Ingeniería',
    career: 'Ing. de Sistemas',
    courses: ['Física Electromagnética'],
    nrc: 'NRC 46661',
    classroom: 'Aula J303',
    campus: 'Huancayo',
    seniority: 'nuevo',
    yearsExperience: 2,
    tier: 'B',
    difficulty: 'Intermedio',
    allowsPlagiarism: false,
    rating: 4.2,
    bio: 'Docente de Física Electromagnética (NRC 46661 · Aula J303). Prácticas dirigidas de electromagnetismo y resolución guiada.',
    reviews: [
      {
        id: 'rev-ec-1',
        author: 'Estudiante UC',
        cycle: 'Ciclo IV',
        course: 'Física Electromagnética',
        rating: 4,
        difficulty: 'Intermedio',
        allowsPlagiarism: false,
        tierVote: 'B',
        comment: 'Comparte qué tal explica la parte práctica y qué recomienda repasar antes del parcial.',
        helpfulCount: 5,
        date: '2026-12-06',
      },
    ],
  },
  {
    id: 'claudia-castillon-de-la-vega',
    full_name: 'Claudia Patricia Castillón De La Vega',
    handle: '@ccastillon.uc',
    initials: 'CC',
    avatarUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
    faculty: 'Humanidades',
    career: 'Ing. de Sistemas',
    courses: ['Laboratorio de Liderazgo e Innovación Intermedio'],
    nrc: 'NRC 51240',
    classroom: 'Sala Meet',
    campus: 'A Distancia',
    seniority: 'antiguo',
    yearsExperience: 6,
    tier: 'S',
    difficulty: 'Fácil',
    allowsPlagiarism: true,
    rating: 4.8,
    bio: 'Co-docente de Laboratorio de Liderazgo e Innovación Intermedio (NRC 51240 · Sala Meet). Dinámicas grupales y proyectos de innovación.',
    reviews: [
      {
        id: 'rev-cc-1',
        author: 'Estudiante UC',
        cycle: 'Ciclo IV',
        course: 'Laboratorio de Liderazgo e Innovación Intermedio',
        rating: 5,
        difficulty: 'Fácil',
        allowsPlagiarism: true,
        tierVote: 'S',
        comment: 'Clases participativas en Sala Meet. Muy importante asistir y trabajar bien con tu equipo en los retos.',
        helpfulCount: 11,
        date: '2026-12-06',
      },
    ],
  },
  {
    id: 'magali-serna-witting',
    full_name: 'Magali Serna Witting',
    handle: '@mserna.uc',
    initials: 'MS',
    avatarUrl: 'https://randomuser.me/api/portraits/women/68.jpg',
    faculty: 'Humanidades',
    career: 'Ing. de Sistemas',
    courses: ['Laboratorio de Liderazgo e Innovación Intermedio'],
    nrc: 'NRC 51240',
    classroom: 'Sala Meet',
    campus: 'A Distancia',
    seniority: 'nuevo',
    yearsExperience: 2,
    tier: 'A',
    difficulty: 'Fácil',
    allowsPlagiarism: true,
    rating: 4.6,
    bio: 'Co-docente de Laboratorio de Liderazgo e Innovación Intermedio (NRC 51240 · Sala Meet). Acompañamiento en metodologías ágiles y liderazgo.',
    reviews: [
      {
        id: 'rev-ms-1',
        author: 'Estudiante UC',
        cycle: 'Ciclo IV',
        course: 'Laboratorio de Liderazgo e Innovación Intermedio',
        rating: 5,
        difficulty: 'Fácil',
        allowsPlagiarism: true,
        tierVote: 'A',
        comment: 'Buena retroalimentación en exposiciones y entregables semanales.',
        helpfulCount: 8,
        date: '2026-12-06',
      },
    ],
  },
];
