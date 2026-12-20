export interface LocalizedText {
  en: string;
  id: string;
}

export interface ProjectData {
  title: string;
  description: string | LocalizedText;
  image: string;
  tags: string[];
  link: string;
  github?: string;
  highlights?: {
    en: string[];
    id: string[];
  };
  role?: LocalizedText;
}

export function getLocalizedText(value: string | LocalizedText, language: 'en' | 'id'): string {
  return typeof value === 'string' ? value : value[language];
}

export const PROJECTS: ProjectData[] = [
  {
    title: 'AksaraKu',
    description: {
      en: 'An interactive cultural archive and educational portal developed by Tim Widyantara for BUDAYA GO! 2026, bridging Indonesian youth with Nusantara script heritage through geocultural cartography, 3D WebGL inscription and manuscript inspection, and computer vision calligraphy practice.',
      id: 'Portal arsip dan platform edukasi budaya interaktif yang dikembangkan oleh Tim Widyantara untuk ajang BUDAYA GO! 2026. Dirancang untuk menjembatani generasi muda Indonesia dengan warisan aksara Nusantara melalui kartografi geokultural, inspeksi prasasti serta naskah 3D WebGL, dan latihan menulis kaligrafi berbasis visi komputer.',
    },
    image: '/assets/aistudio/image_e979b129.png',
    tags: ['React / TypeScript', 'WebGL / Three.js', 'Computer Vision / AI'],
    link: 'https://aksaraku-mu.vercel.app/',
    role: {
      en: 'Tim Widyantara · BUDAYA GO! 2026',
      id: 'Tim Widyantara · BUDAYA GO! 2026',
    },
    highlights: {
      en: [
        'Interactive geocultural map covering six Nusantara scripts (Jawa, Sunda, Bali, Lontara, Batak, and Rejang)',
        '3D WebGL artifact gallery for inspecting historical inscriptions and manuscripts up close',
        'AI computer vision calligraphy practice canvas paired with structured learning modules and quizzes',
      ],
      id: [
        'Kartografi geokultural interaktif mencakup enam tradisi aksara Nusantara (Jawa, Sunda, Bali, Lontara, Batak, dan Rejang)',
        'Galeri artefak 3D WebGL untuk menginspeksi prasasti dan naskah bersejarah secara detail',
        'Kanvas latihan menulis kaligrafi berbasis visi komputer (AI) dilengkapi modul dan kuis interaktif',
      ],
    },
  },
  {
    title: 'SORA - Sobat Rantau',
    description: {
      en: 'SORA (Sobat Rantau) is a modern web application crafted to support mental health, habit tracking, and daily productivity for students living away from home.',
      id: 'Aplikasi web modern pendukung kesehatan mental, pelacak kebiasaan, dan produktivitas harian mahasiswa rantau dengan antarmuka yang empatik dan intuitif.',
    },
    image: '/img/SORA.png',
    tags: ['React', 'Tailwind', 'Vite'],
    link: 'https://sora-sobat-rantau.vercel.app/',
    github: 'https://github.com/JarsXen/SORA---SOBAT-RANTAU.git',
    role: {
      en: 'Frontend & UI/UX Developer',
      id: 'Frontend & UI/UX Developer',
    },
    highlights: {
      en: [
        'Interactive mood and productivity tracking tailored for university students',
        'Responsive, component-driven layout built with React and Tailwind CSS',
        'Empathetic, user-centered interface design with low cognitive friction',
      ],
      id: [
        'Pelacak mood dan produktivitas harian yang disesuaikan untuk mahasiswa rantau',
        'Tata letak responsif berbasis komponen menggunakan React dan Tailwind CSS',
        'Desain antarmuka yang empatik dan ramah pengguna dengan friksi visual minimal',
      ],
    },
  },
  {
    title: 'EcoDigital Nusantara',
    description: {
      en: 'An environmental education and sustainability web platform built for Technoversary 25, raising ecological awareness through interactive storytelling and clean digital design.',
      id: 'Platform edukasi lingkungan dan keberlanjutan digital untuk kompetisi nasional Technoversary 25 melalui modul interaktif dan desain modern.',
    },
    image: '/img/EcoDigital.png',
    tags: ['React', 'Tailwind', 'Vite'],
    link: 'https://ecodigitalnusantara.vercel.app/',
    github: 'https://github.com/JarsXen/webdesign_FAR-TEAM_technoversary25.git',
    role: {
      en: 'FAR TEAM Competition Project',
      id: 'Proyek Kompetisi FAR TEAM',
    },
    highlights: {
      en: [
        'Developed for the Technoversary 25 national web design competition',
        'Interactive digital sustainability awareness modules with modern typography',
        'Optimized client-side rendering and fluid responsive layout',
      ],
      id: [
        'Dikembangkan untuk kompetisi nasional web design Technoversary 25',
        'Modul edukasi keberlanjutan digital interaktif dengan tipografi modern',
        'Rendering client-side teroptimasi dengan tata letak responsif yang mulus',
      ],
    },
  },
  {
    title: 'JumpaUMKM',
    description: {
      en: 'The MSME Directory is a web application developed by FAR TEAM for a technology competition, helping local communities find, explore, and support micro-businesses with ease.',
      id: 'Direktori digital UMKM yang dikembangkan FAR TEAM untuk kompetisi teknologi, membantu masyarakat menemukan, mengeksplorasi, dan mendukung usaha mikro lokal.',
    },
    image: '/img/UMKM.png',
    tags: ['React', 'Tailwind', 'Vite'],
    link: 'https://farteam-umkm-app.vercel.app/',
    github: 'https://github.com/JarsXen/FAR-TEAM---UMKM-APP.git',
    role: {
      en: 'Fullstack / Frontend Engineer',
      id: 'Fullstack / Frontend Engineer',
    },
    highlights: {
      en: [
        'Local business directory with fast search and category filtering',
        'Mobile-first responsive cards and clean location exploration',
        'Collaborative development as part of the FAR TEAM competition lineup',
      ],
      id: [
        'Direktori bisnis lokal dengan pencarian cepat dan penyaringan kategori',
        'Kartu responsif mobile-first untuk kemudahan eksplorasi lokasi usaha',
        'Pengembangan kolaboratif sebagai bagian dari rangkaian kompetisi FAR TEAM',
      ],
    },
  },
];
