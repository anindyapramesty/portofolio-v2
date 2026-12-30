// Terjemahan data project untuk mode bahasa Indonesia.
// Hanya berisi teks yang berubah. Gambar, link, dan sisanya tetap dari projects.js dan details.js

export const projectsId = {
  'iot-dashboard': {
    title: 'Dasbor IoT',
    tag: 'Website · Dasbor',
    description:
      'Dasbor pemantau suhu dan kelembapan ruangan yang menerima data sensor secara real-time melalui MQTT.',
    category: 'Website Dasbor',
    tagline: 'Memantau langsung dari browser.',
    work: {
      label: 'Website Dasbor',
      title: 'Dasbor IoT',
      description:
        'Dasbor pemantau suhu dan kelembapan ruangan yang menerima data sensor secara real-time melalui MQTT.',
    },
  },
  'desa-wisata-prambanan': {
    eyebrow: 'profil untuk',
    title: 'Website Profil Desa Wisata Prambanan',
    tag: 'Prambanan · Komunitas',
    description:
      'Website profil desa wisata yang memperkenalkan sejarah, budaya, dan keindahan kawasan Candi Prambanan.',
    category: 'Website Profil',
    tagline: 'Sejarah, budaya & keindahan Prambanan.',
    work: {
      title: 'Profil',
      titleItalic: 'Desa Wisata',
      description:
        'Website profil desa wisata yang memperkenalkan sejarah, budaya, dan keindahan kawasan Candi Prambanan.',
    },
  },
  'futastone-beton-precast': {
    eyebrow: 'project magang untuk Futastone',
    title: 'Slicing Halaman Beton Precast',
    tag: 'Magang · Futastone',
    description:
      'Halaman kategori dan subkategori beton precast di website Futastone, diubah dari desain menjadi halaman WordPress dengan Elementor.',
    category: 'Slicing Halaman',
    tagline: 'Dari desain menjadi halaman online.',
    work: {
      label: 'Project Magang',
      title: 'Slicing Halaman',
      titleItalic: 'Beton Precast',
      description:
        'Halaman kategori dan subkategori beton precast di website Futastone, diubah dari desain menjadi halaman WordPress dengan Elementor.',
    },
  },
}

export const detailsId = {
  'iot-dashboard': {
    title: ['Dasbor', 'IoT'],
    label: 'Website Dasbor / 2025',
    intro:
      'Dasbor pemantau suhu dan kelembapan ruangan yang menerima data sensor secara real-time melalui MQTT.',
    role: 'Tampilan dasbor, integrasi MQTT &\nvisualisasi data',
    hardware: 'ESP32 · sensor suhu & kelembapan',
    overview:
      'Sistem pemantau suhu dan kelembapan berbasis IoT. Sensor pada rangkaian membaca kondisi ruangan, lalu ESP32 mengolah datanya dan mengirimkannya melalui protokol MQTT.',
    overviewText:
      'Data yang diterima ditampilkan di website secara real-time, dalam bentuk angka dan grafik. Perubahan kondisi ruangan bisa dipantau langsung dari browser, tanpa perlu memeriksa alatnya.',
    background: {
      title: 'Masalahnya',
      text: 'Memantau suhu dan kelembapan ruangan secara manual mengharuskan pengguna memeriksa alat sensor langsung. Akibatnya, perubahan kondisi ruangan sulit diketahui dengan cepat dan terus-menerus.',
    },
    myRole: {
      title: 'Yang saya buat',
      text: 'Mengembangkan website dasbor untuk menampilkan data suhu dan kelembapan dari sensor IoT. Saya bertanggung jawab membuat tampilan dasbor, menghubungkan komunikasi MQTT, dan menampilkan data secara real-time.',
    },
    decisions:
      '*HTML, CSS, dan JavaScript* dipakai untuk membangun tampilan dasbor yang ringan dan responsif, dengan *Chart.js* untuk menampilkan grafik. Protokol *MQTT* dipilih sebagai penghubung antara perangkat IoT dan website karena mendukung pertukaran data secara real-time.',
    features: [
      { title: 'Data real-time', text: 'Data sensor diterima langsung melalui protokol MQTT.' },
      { title: 'Angka & grafik', text: 'Suhu dan kelembapan tampil sebagai angka dan grafik Chart.js.' },
      { title: 'Lewat browser', text: 'Memantau kondisi ruangan tanpa memeriksa alatnya langsung.' },
      { title: 'Tampilan ringan', text: 'Tampilan dasbor yang ringan dan responsif.' },
    ],
    desktopCaption: 'Dasbor — Desktop',
    result:
      'Berhasil mengembangkan dasbor berbasis web yang menampilkan data suhu dan kelembapan dari sensor IoT secara real-time dalam bentuk angka dan grafik. *Pengguna dapat memantau perubahan kondisi ruangan lewat browser,* tanpa perlu memeriksa alatnya langsung.',
    nextTitle: 'Profil *Desa Wisata*',
  },

  'desa-wisata-prambanan': {
    eyebrow: 'profil untuk Prambanan',
    title: ['Website Profil', 'Desa Wisata'],
    intro:
      'Website profil desa wisata yang memperkenalkan sejarah, budaya, dan keindahan kawasan Candi Prambanan.',
    category: 'Website Profil Desa Wisata',
    role: 'Tampilan antarmuka, komponen halaman, navigasi & fitur pop-up',
    deployment: 'GitHub Pages — ter-deploy otomatis setiap kode diperbarui',
    overview:
      'Website profil desa wisata yang menampilkan sejarah, budaya, dan keindahan kawasan Candi Prambanan. Dibangun dengan React dan Vite, serta React Router untuk mengatur perpindahan halaman.',
    overviewText:
      'Perpindahan antarmenu terasa langsung tanpa memuat ulang browser. Setiap kartu budaya interaktif: saat diklik, muncul pop-up berisi penjelasan lengkap. Seluruh tampilannya responsif, dari layar HP sampai desktop. Website ter-deploy otomatis ke GitHub Pages setiap kode diperbarui.',
    background: {
      title: 'Masalahnya',
      text: 'Informasi tentang sejarah, budaya, dan potensi wisata kawasan Prambanan tersebar di berbagai sumber. Dibutuhkan satu media digital yang menyajikan informasi wisata secara teratur, menarik, dan mudah diakses pengunjung.',
    },
    myRole: {
      title: 'Yang saya buat',
      text: 'Mengembangkan website profil desa wisata dengan React. Saya membuat tampilannya, menyusun komponen halaman, mengatur navigasi antarhalaman, membuat fitur pop-up informasi budaya, dan memastikan desainnya responsif.',
    },
    decisions:
      '*React* dipakai untuk membangun tampilan berbasis komponen, sehingga kodenya lebih teratur dan mudah dikembangkan. *Vite* dipakai sebagai build tool dengan template bawaan React, sedangkan *React Router* mengatur perpindahan halaman tanpa memuat ulang browser.',
    features: [
      { title: 'Navigasi cepat', text: 'React Router berpindah halaman tanpa memuat ulang browser.' },
      { title: 'Pop-up budaya', text: 'Setiap kartu budaya membuka pop-up berisi penjelasan lengkap.' },
      { title: 'Responsif', text: 'Menyesuaikan dari layar HP sampai desktop.' },
      { title: 'Deploy otomatis', text: 'Ter-deploy ke GitHub Pages setiap kode diperbarui.' },
    ],
    desktopCaption: 'Beranda — Desktop',
    mobileCaption: 'Pop-up budaya',
    result:
      'Berhasil mengembangkan website profil desa wisata yang menyajikan informasi sejarah, budaya, dan potensi wisata Prambanan. *Website ini memiliki navigasi antarhalaman, pop-up informasi pada kartu budaya, dan desain responsif* yang bisa diakses lewat desktop maupun HP.',
    nextTitle: 'Slicing Halaman *Beton Precast*',
  },

  'futastone-beton-precast': {
    eyebrow: 'project magang untuk Futastone',
    title: ['Slicing Halaman', 'Beton Precast'],
    label: 'Project Magang / 2026',
    intro:
      'Halaman kategori dan subkategori beton precast di website Futastone, diubah dari desain menjadi halaman WordPress dengan Elementor.',
    category: 'Slicing Halaman',
    role: 'Slicing halaman kategori & subkategori beton precast',
    deployment: 'Online di futastone.com, sebagai bagian dari website perusahaan',
    overview:
      'Project magang di CV Futake Indonesia. Saya mengerjakan satu bagian dari website Futastone, yaitu halaman kategori beton precast dan halaman subkategorinya.',
    overviewText:
      'Halaman kategori memperkenalkan produk beton precast dan mengarahkan pengunjung ke setiap subkategori, seperti guiding block, paving block, dan roster. Setiap halaman subkategori menampilkan produk, spesifikasi, dan pertanyaan yang sering diajukan.',
    background: {
      title: 'Tugasnya',
      text: 'Futastone memiliki banyak jenis produk beton precast. Setiap kelompok produk membutuhkan halamannya sendiri, supaya pengunjung bisa menemukan produk yang tepat dan membaca detailnya tanpa mencari di seluruh katalog.',
    },
    myRole: {
      title: 'Yang saya buat',
      text: 'Mengubah desain halaman kategori beton precast dan subkategorinya menjadi halaman WordPress dengan Elementor. Bagian lain dari website Futastone di luar pekerjaan saya.',
    },
    decisions:
      'Halaman dibuat dengan *Elementor* karena website Futastone memakai *WordPress*. Setiap subkategori mengikuti *susunan halaman yang sama,* sehingga pengunjung selalu tahu di mana mencari produk, spesifikasi, dan jawaban.',
    features: [
      { title: 'Halaman kategori', text: 'Satu halaman yang mengumpulkan semua subkategori beton precast.' },
      { title: 'Subkategori', text: 'Produk, spesifikasi, dan foto untuk setiap kelompok produk.' },
      { title: 'Tampilan responsif', text: 'Tampilannya menyesuaikan dari desktop sampai HP.' },
      { title: 'Kontak WhatsApp', text: 'Pengunjung bisa bertanya tentang produk langsung lewat WhatsApp.' },
    ],
    desktopCaption: 'Halaman kategori — Desktop',
    mobileCaption: 'Halaman subkategori — HP',
    result:
      'Halaman kategori dan subkategori beton precast sudah online di website Futastone. *Pengunjung bisa melihat setiap kelompok produk, membaca spesifikasinya, dan menghubungi perusahaan* lewat desktop maupun HP.',
    nextTitle: 'Dasbor *IoT*',
  },
}
