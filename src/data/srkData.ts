import portraitImg from '../assets/images/srk_portrait.jpg';
import filmfareImg from '../assets/images/srk_filmfare.jpg';
import berlin2010Img from '../assets/images/srk_berlin_2010.jpg';
import berlin2008Img from '../assets/images/srk_berlin_2008.jpg';
import iffiAddressImg from '../assets/images/srk_iffi_address.jpg';

export type FolioChapter = 'overview' | 'profile' | 'timeline' | 'filmography' | 'legacy';

export interface ChapterMeta {
  id: FolioChapter;
  number: string;
  label: string;
  subtitle: string;
}

export interface ArchivalPhoto {
  id: string;
  src: string;
  title: string;
  event: string;
  year: string;
  location: string;
  caption: string;
  credit: string;
  objectPosition?: string;
}

export interface CareerStat {
  value: string;
  label: string;
  detail: string;
}

export interface TimelineEvent {
  year: string;
  era: string;
  title: string;
  description: string;
}

export interface FilmEntry {
  year: number;
  era: '1990s' | '2000s' | '2020s';
  title: string;
  role: string;
  director: string;
  distinction: string;
}

export interface HonourItem {
  year: string;
  title: string;
  body: string;
  category: 'State & Global' | 'Cinema' | 'Humanitarian';
  detail: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const FOLIO_CHAPTERS: ChapterMeta[] = [
  {
    id: 'overview',
    number: '01',
    label: 'Overview',
    subtitle: 'Cover Folio & Career Pillars',
  },
  {
    id: 'profile',
    number: '02',
    label: 'Profile',
    subtitle: 'Actor Dossier, Ventures & Craft',
  },
  {
    id: 'timeline',
    number: '03',
    label: 'Timeline',
    subtitle: 'Chronology from 1965 to 2025',
  },
  {
    id: 'filmography',
    number: '04',
    label: 'Filmography',
    subtitle: 'Landmark Films & Major Honours',
  },
  {
    id: 'legacy',
    number: '05',
    label: 'Legacy',
    subtitle: 'Interactive Quiz, Gallery & Sources',
  },
];

export const ARCHIVAL_PHOTOS: ArchivalPhoto[] = [
  {
    id: 'marrakech-2012',
    src: portraitImg,
    title: 'Marrakech International Film Festival Portrait',
    event: '12th Marrakech International Film Festival',
    year: '2012',
    location: 'Marrakech, Morocco',
    caption:
      'Shah Rukh Khan at the 12th Marrakech International Film Festival, where Indian cinema was honoured as the festival’s centenary tribute.',
    credit: 'Salah Ghrissi · Wikimedia Commons (CC BY-SA 3.0)',
    objectPosition: 'center 15%',
  },
  {
    id: 'filmfare-61',
    src: filmfareImg,
    title: '61st Filmfare Awards Gala',
    event: 'Filmfare Awards Ceremony',
    year: '2016',
    location: 'Mumbai, India',
    caption:
      'In black tie at the 61st Filmfare Awards—an institution where he holds a joint-record eight Best Actor trophies and 14 competitive wins.',
    credit: 'Wikimedia Commons (CC BY 3.0)',
    objectPosition: 'center 14%',
  },
  {
    id: 'berlinale-2010',
    src: berlin2010Img,
    title: 'Berlinale Premiere of My Name Is Khan',
    event: '60th Berlin International Film Festival',
    year: '2010',
    location: 'Berlin, Germany',
    caption:
      'Greeting international supporters after the press conference for My Name Is Khan, which screened Out of Competition at the 60th Berlinale.',
    credit: 'Wikimedia Commons (CC BY 3.0)',
    objectPosition: 'center 18%',
  },
  {
    id: 'iffi-2011',
    src: iffiAddressImg,
    title: 'Inaugural Address at 42nd IFFI Goa',
    event: '42nd International Film Festival of India',
    year: '2011',
    location: 'Madgaon, Goa',
    caption:
      'Addressing delegates as Chief Guest at the inaugural ceremony of the 42nd International Film Festival of India at Ravindra Bhavan.',
    credit: 'PIB / Ministry of I&B · GODL-India',
    objectPosition: 'center 20%',
  },
  {
    id: 'berlinale-2008',
    src: berlin2008Img,
    title: 'Berlinale Arrival for Om Shanti Om',
    event: '58th Berlin International Film Festival',
    year: '2008',
    location: 'Potsdamer Platz, Berlin',
    caption:
      'Arriving at Potsdamer Platz for the 58th Berlin International Film Festival screening of Om Shanti Om, celebrating classic Hindi cinema.',
    credit: 'Wikimedia Commons (CC BY 3.0)',
    objectPosition: 'center 20%',
  },
];

export const COVER_STATS: CareerStat[] = [
  {
    value: '33+',
    label: 'Years in Hindi Cinema',
    detail: 'Debuted in Deewana (June 1992)',
  },
  {
    value: '90+',
    label: 'Feature Films',
    detail: 'Lead, cameos & productions',
  },
  {
    value: '8×',
    label: 'Filmfare Best Actor',
    detail: 'Joint all-time record (14 total wins)',
  },
  {
    value: '2025',
    label: 'National Film Award',
    detail: '71st National Best Actor for Jawan',
  },
];

export const OVERVIEW_PILLARS = [
  {
    index: '01',
    title: 'Cinema & Craft',
    description:
      'From anti-hero breakthroughs in Baazigar and Darr to timeless dramas such as Dilwale Dulhania Le Jayenge, Swades, Chak De! India, My Name Is Khan, and Jawan.',
  },
  {
    index: '02',
    title: 'Red Chillies & KKR',
    description:
      'Co-founder of Red Chillies Entertainment (est. 2002), a pioneering Indian studio and visual-effects house, and co-owner of three-time IPL champions Kolkata Knight Riders.',
  },
  {
    index: '03',
    title: 'Global Honours & Meer Foundation',
    description:
      'Recipient of the Padma Shri, France’s Légion d’honneur, Locarno’s Pardo alla Carriera, and the WEF Crystal Award for supporting acid attack survivors through Meer Foundation.',
  },
];

export const ACTOR_DOSSIER = [
  { label: 'Full Name', value: 'Shah Rukh Khan' },
  { label: 'Born', value: 'November 2, 1965 · New Delhi, India' },
  { label: 'Parents', value: 'Meer Taj Mohammed Khan & Lateef Fatima' },
  { label: 'Schooling', value: 'St. Columba’s School, New Delhi (Sword of Honour)' },
  { label: 'Higher Education', value: 'B.A. (Hons.) Economics, Hansraj College · Jamia Millia Islamia' },
  { label: 'Theatre Training', value: 'Theatre Action Group (TAG), New Delhi under Barry John' },
  { label: 'Television Debut', value: 'Fauji (1989) & Circus (1989–1990) on Doordarshan' },
  { label: 'Film Debut', value: 'Deewana (June 25, 1992) · Filmfare Best Male Debut' },
  { label: 'Family', value: 'Married to Gauri Khan (1991) · Children: Aryan, Suhana, AbRam' },
  { label: 'Key Ventures', value: 'Red Chillies Entertainment · Kolkata Knight Riders · Meer Foundation' },
];

export const VENTURES_PROFILE = [
  {
    name: 'Red Chillies Entertainment',
    founded: '2002',
    summary:
      'Co-founded with Gauri Khan in Mumbai, the studio produces major Hindi feature films and houses Red Chillies VFX, one of India’s premier visual-effects facilities.',
  },
  {
    name: 'Kolkata Knight Riders (KKR)',
    founded: '2008',
    summary:
      'Co-owned alongside Juhi Chawla and Jay Mehta, KKR has won three Indian Premier League championships (2012, 2014, and 2024) and expanded into global T20 leagues.',
  },
  {
    name: 'Meer Foundation',
    founded: '2013',
    summary:
      'Named after his father Meer Taj Mohammed Khan, the philanthropic foundation funds corrective surgeries, legal aid, and livelihood support for women survivors of acid attacks.',
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '1965',
    era: 'Early Life',
    title: 'Born in New Delhi',
    description:
      'Born on November 2, 1965 in New Delhi. Excelled in academics, theatre, and sports at St. Columba’s School—receiving the Sword of Honour—before earning an economics degree at Hansraj College.',
  },
  {
    year: '1989',
    era: 'Television',
    title: 'Breakthrough in Fauji & Circus',
    description:
      'Trained on stage under Barry John’s Theatre Action Group before capturing national attention as Lt. Abhimanyu Rai in Doordarshan’s military drama Fauji, followed by Aziz Mirza’s Circus.',
  },
  {
    year: '1992',
    era: 'Film Debut',
    title: 'Silver Screen Arrival in Deewana',
    description:
      'Moved to Mumbai after his mother’s passing and debuted in Deewana (June 1992), winning the Filmfare Award for Best Male Debut alongside early turns in Chamatkar and Raju Ban Gaya Gentleman.',
  },
  {
    year: '1993 – 1995',
    era: 'Stardom',
    title: 'Anti-Hero Triumphs & Dilwale Dulhania Le Jayenge',
    description:
      'Won his first Filmfare Best Actor for Baazigar (1993), stunned audiences in Darr (1993), and redefined Indian romance with Aditya Chopra’s Dilwale Dulhania Le Jayenge (1995).',
  },
  {
    year: '2002 – 2007',
    era: 'Artistic Peak',
    title: 'Devdas, Swades, Chak De! India & Red Chillies',
    description:
      'Co-founded Red Chillies Entertainment (2002), walked the Cannes red carpet with Devdas, and earned lasting critical acclaim for grounded performances in Swades (2004) and Chak De! India (2007).',
  },
  {
    year: '2005 – 2014',
    era: 'Global Ambassador',
    title: 'Padma Shri, Berlinale & Légion d’honneur',
    description:
      'Conferred the Padma Shri (2005), France’s Ordre des Arts et des Lettres (2007) and Légion d’honneur (2014), while My Name Is Khan (2010) expanded Hindi cinema’s reach across Europe and the Middle East.',
  },
  {
    year: '2023',
    era: 'Historic Comeback',
    title: 'Pathaan, Jawan & Dunki',
    description:
      'Returned to leading roles after four years with three consecutive theatrical successes—becoming the first Indian actor to deliver two ₹1,000+ crore worldwide grossers (Pathaan and Jawan) in one calendar year.',
  },
  {
    year: '2024 – 2025',
    era: 'Lifetime & National Honours',
    title: 'Locarno Career Leopard & 71st National Film Award',
    description:
      'Became the first Indian recipient of the Pardo alla Carriera at the 77th Locarno Film Festival (August 2024) and won the 71st National Film Award for Best Actor (2025) for Jawan.',
  },
];

export const LANDMARK_FILMS: FilmEntry[] = [
  {
    year: 1992,
    era: '1990s',
    title: 'Deewana',
    role: 'Raja Sahay',
    director: 'Raj Kanwar',
    distinction: 'Hindi film debut · Filmfare Best Male Debut',
  },
  {
    year: 1993,
    era: '1990s',
    title: 'Baazigar',
    role: 'Ajay Sharma / Vicky Malhotra',
    director: 'Abbas–Mustan',
    distinction: 'First Filmfare Best Actor Award',
  },
  {
    year: 1994,
    era: '1990s',
    title: 'Kabhi Haan Kabhi Naa',
    role: 'Sunil',
    director: 'Kundan Shah',
    distinction: 'Filmfare Critics Award for Best Actor',
  },
  {
    year: 1995,
    era: '1990s',
    title: 'Dilwale Dulhania Le Jayenge',
    role: 'Raj Malhotra',
    director: 'Aditya Chopra',
    distinction: 'Filmfare Best Actor · Longest-running Indian film',
  },
  {
    year: 1997,
    era: '1990s',
    title: 'Dil To Pagal Hai',
    role: 'Rahul',
    director: 'Yash Chopra',
    distinction: 'Filmfare Best Actor · National Award for Best Popular Film',
  },
  {
    year: 1998,
    era: '1990s',
    title: 'Kuch Kuch Hota Hai',
    role: 'Rahul Khanna',
    director: 'Karan Johar',
    distinction: 'Filmfare Best Actor · Landmark 1990s cultural hit',
  },
  {
    year: 2002,
    era: '2000s',
    title: 'Devdas',
    role: 'Devdas Mukherjee',
    director: 'Sanjay Leela Bhansali',
    distinction: 'Filmfare Best Actor · Screened at 2002 Cannes Film Festival',
  },
  {
    year: 2004,
    era: '2000s',
    title: 'Swades',
    role: 'Mohan Bhargava',
    director: 'Ashutosh Gowariker',
    distinction: 'Filmfare Best Actor · Widely acclaimed career performance',
  },
  {
    year: 2007,
    era: '2000s',
    title: 'Chak De! India',
    role: 'Coach Kabir Khan',
    director: 'Shimit Amin',
    distinction: 'Filmfare Best Actor · National Award for Best Popular Film',
  },
  {
    year: 2010,
    era: '2000s',
    title: 'My Name Is Khan',
    role: 'Rizwan Khan',
    director: 'Karan Johar',
    distinction: 'Record 8th Filmfare Best Actor · 60th Berlinale screening',
  },
  {
    year: 2023,
    era: '2020s',
    title: 'Pathaan',
    role: 'Pathaan',
    director: 'Siddharth Anand',
    distinction: '₹1,000+ crore worldwide blockbuster comeback',
  },
  {
    year: 2023,
    era: '2020s',
    title: 'Jawan',
    role: 'Vikram Rathore & Azad',
    director: 'Atlee',
    distinction: '71st National Film Award for Best Actor (2025)',
  },
  {
    year: 2023,
    era: '2020s',
    title: 'Dunki',
    role: 'Hardayal “Hardy” Singh Dhillon',
    director: 'Rajkumar Hirani',
    distinction: 'Third consecutive theatrical hit of 2023',
  },
];

export const MAJOR_HONOURS: HonourItem[] = [
  {
    year: '2025',
    title: '71st National Film Award — Best Actor',
    body: 'Directorate of Film Festivals, Government of India',
    category: 'Cinema',
    detail: 'Honoured for his dual performance in Jawan (2023), marking his first National Film Award for Best Actor.',
  },
  {
    year: '2024',
    title: 'Pardo alla Carriera (Career Leopard)',
    body: '77th Locarno Film Festival, Switzerland',
    category: 'Cinema',
    detail: 'First Indian personality awarded the festival’s lifetime achievement honour at Piazza Grande.',
  },
  {
    year: '2018',
    title: 'World Economic Forum Crystal Award',
    body: 'World Economic Forum, Davos',
    category: 'Humanitarian',
    detail: 'Recognised for leadership in championing children’s and women’s rights in India via Meer Foundation.',
  },
  {
    year: '2014',
    title: 'Chevalier de la Légion d’honneur',
    body: 'Government of France',
    category: 'State & Global',
    detail: 'France’s highest civilian order of merit, recognising his contribution to cultural diversity and cinema.',
  },
  {
    year: '2007',
    title: 'Ordre des Arts et des Lettres',
    body: 'Ministry of Culture, France',
    category: 'State & Global',
    detail: 'Conferred the rank of Officier for his exceptional international influence in film and the arts.',
  },
  {
    year: '2005',
    title: 'Padma Shri',
    body: 'Government of India',
    category: 'State & Global',
    detail: 'India’s fourth-highest civilian award, presented by President Dr. A. P. J. Abdul Kalam for contributions to cinema.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which Doordarshan television series marked Shah Rukh Khan’s national breakthrough in 1989?',
    options: ['Circus', 'Fauji', 'Wagle Ki Duniya', 'Umeed'],
    correctIndex: 1,
    explanation: 'Shah Rukh Khan rose to nationwide popularity as Lt. Abhimanyu Rai in Colonel Raj Kapoor’s Fauji (1989).',
  },
  {
    id: 'q2',
    question: 'For which 2023 film did Shah Rukh Khan win the 71st National Film Award for Best Actor in 2025?',
    options: ['Pathaan', 'Dunki', 'Jawan', 'Swades'],
    correctIndex: 2,
    explanation: 'He won Best Actor at the 71st National Film Awards for his dual role as Vikram Rathore and Azad in Jawan.',
  },
  {
    id: 'q3',
    question: 'Which European film festival awarded him the Pardo alla Carriera (Career Leopard) in August 2024?',
    options: ['Cannes Film Festival', 'Venice Film Festival', 'Berlinale', 'Locarno Film Festival'],
    correctIndex: 3,
    explanation: 'He became the first Indian recipient of the Pardo alla Carriera at the 77th Locarno Film Festival in Switzerland.',
  },
  {
    id: 'q4',
    question: 'Which film earned Shah Rukh Khan his very first Filmfare Award for Best Actor?',
    options: ['Deewana (1992)', 'Baazigar (1993)', 'Darr (1993)', 'Dilwale Dulhania Le Jayenge (1995)'],
    correctIndex: 1,
    explanation: 'Deewana earned him Best Male Debut, while Baazigar (1993) won him his first of eight Filmfare Best Actor trophies.',
  },
  {
    id: 'q5',
    question: 'In which three IPL seasons did his co-owned franchise Kolkata Knight Riders win the championship?',
    options: ['2010, 2014, 2022', '2012, 2014, 2024', '2011, 2016, 2024', '2012, 2018, 2023'],
    correctIndex: 1,
    explanation: 'Kolkata Knight Riders lifted the Indian Premier League trophy in 2012, 2014, and 2024.',
  },
];

export const VERIFIED_SOURCES = [
  'Press Information Bureau (PIB) & 71st National Film Awards Official Announcement (2025)',
  'Locarno Film Festival Official Archive — 77th Edition Pardo alla Carriera (August 2024)',
  'Ministry of Home Affairs, Government of India — Padma Awards Registry (2005)',
  'Embassy of France in India — Légion d’honneur (2014) & Ordre des Arts et des Lettres (2007)',
  'World Economic Forum Crystal Award Citation (Davos, 2018) & Meer Foundation',
  'Wikimedia Commons Verified Creative Commons & GODL-India Photography',
];
