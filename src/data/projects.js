// Gambar diambil dari folder public/image/
// Kalau filenya belum ada, website tetap jalan (gambar tampil sebagai kotak abu-abu)

export const projects = [
  {
    slug: 'iot-dashboard',
    number: '01',
    eyebrow: null,
    title: 'IoT Dashboard',
    tag: 'Website · Dashboard',
    description:
      'A room temperature and humidity monitoring dashboard that receives sensor data in real time via MQTT.',
    category: 'Website Dashboard',
    stack: 'HTML · CSS · JS · Chart.js · MQTT',
    year: '2025',
    tagline: 'Monitoring, right from the browser.',
    image: '/image/projects/iot-dashboard.webp',
    thumbPosition: '62% center',
    mobileImage: '/image/projects/iot-dashboard-mobile.png',
    // Teks khusus halaman Work
    work: {
      label: 'Website Dashboard',
      title: 'IoT Dashboard',
      description:
        'A room temperature and humidity monitoring dashboard that receives sensor data in real time via MQTT.',
    },
  },
  {
    slug: 'desa-wisata-prambanan',
    number: '02',
    eyebrow: 'a profile for',
    title: 'Tourist Village Profile Website for Prambanan',
    tag: 'Prambanan · Community',
    description:
      'A tourist village profile website that introduces the history, culture, and beauty of the Prambanan Temple area.',
    category: 'Profile Website',
    stack: 'React · Vite · React Router · CSS',
    year: '2025',
    tagline: 'History, culture & beauty of Prambanan.',
    image: '/image/projects/desa-wisata.webp',
    mobileImage: '/image/projects/desa-wisata-mobile.webp',
    // Teks khusus halaman Work
    work: {
      label: 'Prambanan, Yogyakarta',
      title: 'Tourist Village',
      titleItalic: 'Profile',
      description:
        'A tourism village profile website that introduces the history, culture, and beauty of the Prambanan Temple area.',
    },
  },
    {
    slug: 'futastone-beton-precast',
    number: '03',
    eyebrow: 'internship project for Futastone',
    title: 'Slicing Beton Precast Pages',
    tag: 'Internship · Futastone',
    description:
      'The precast concrete category and subcategory pages of the Futastone website, sliced from a design into WordPress with Elementor.',
    category: 'Page Slicing',
    stack: 'WordPress · Elementor',
    year: '2026',
    tagline: 'From design to live pages.',
    image: '/image/projects/futastone.webp',
    thumbPosition: '45% center',
    mobileImage: '/image/projects/futastone-mobile.webp',
    // Teks khusus halaman Work
    work: {
      label: 'Internship Project',
      title: 'Slicing Beton Precast',
      titleItalic: 'Pages',
      description:
        'The precast concrete category and subcategory pages of the Futastone website, sliced from a design into WordPress with Elementor.',
    },
  },
]
