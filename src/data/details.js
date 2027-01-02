// Isi halaman detail project. Kuncinya harus sama dengan "slug" di projects.js
// Teks di antara tanda *bintang* tampil miring.

export const details = {
  'iot-dashboard': {
    motion: 'signal',
    eyebrow: 'real-time',
    title: ['IoT', 'Dashboard'], // satu isi = satu baris
    label: 'Website Dashboard / 2025',
    intro:
      'A room temperature and humidity monitoring dashboard that receives sensor data in real time via MQTT.',

    // Isi dengan alamat website dan GitHub project ini
    liveUrl: 'https://anindyapramesty.github.io/IoT_Dashboard/',
    codeUrl: 'https://github.com/anindyapramesty/IoT_Dashboard',

    role: 'Dashboard interface, MQTT integration &\ndata\nvisualization',
    tech: ['HTML', 'CSS', 'JavaScript', 'Chart.js', 'MQTT'],
    hardware: 'ESP32 · temperature & humidity sensors',

    overview:
      'An IoT-based temperature and humidity monitoring system. Sensors integrated into the circuit read the room’s conditions, and an ESP32 processes this data, transmitting it via the MQTT protocol.',
    overviewText:
      'The received data is then displayed on a website in real-time — presented as both numerical values and graphs — allowing for the monitoring of environmental changes directly from a browser, without the need to physically check the device.',

    background: {
      title: 'The problem',
      text: 'Manual monitoring of room temperature and humidity requires checking the sensor devices directly. This makes it difficult for users to stay informed about changes in room conditions in a prompt and continuous manner.',
    },
    myRole: {
      title: 'What I built',
      text: 'Developing a dashboard website to display temperature and humidity data from IoT sensors. Responsible for creating the dashboard interface, integrating MQTT communication, and implementing real-time data visualization.',
    },
    decisions:
      '*HTML, CSS, and JavaScript* are used to build a lightweight and responsive dashboard interface, with *Chart.js* employed to render the graphs. The *MQTT* protocol was selected as the communication medium between the IoT devices and the website, as it supports real-time data exchange.',

    features: [
      { title: 'Real-time data', text: 'Sensor readings received live via the MQTT protocol.' },
      { title: 'Values & graphs', text: 'Temperature and humidity shown as numbers and Chart.js graphs.' },
      { title: 'Browser access', text: 'Monitor room conditions without checking the device directly.' },
      { title: 'Lightweight UI', text: 'A lightweight and responsive dashboard interface.' },
    ],

    desktopCaption: 'Dashboard — Desktop',
    result:
      'Successfully developed a web-based dashboard that displays real-time temperature and humidity data from IoT sensors in the form of numerical values and graphs. *Users can monitor changes in room conditions via a web browser,* eliminating the need to check the devices directly.',

    nextTitle: 'Tourist Village *Profile Website*',
  },

  'desa-wisata-prambanan': {
    motion: 'shadow',
    eyebrow: 'a profile for Prambanan',
    title: ['Tourist Village', 'Profile Website'],
    label: 'Prambanan, Yogyakarta / 2025',
    intro:
      'A tourism village profile website that introduces the history, culture, and beauty of the Prambanan Temple area.',

    liveUrl: 'https://anindyapramesty.github.io/desa-wisata/',
    codeUrl: 'https://github.com/anindyapramesty/desa-wisata',

    category: 'Tourism Village Profile Website',
    role: 'User interface, page components, navigation & pop-up features',
    tech: ['React', 'Vite', 'React Router', 'CSS'],
    deployment: 'GitHub Pages — deployed automatically whenever the code is updated',

    overview:
      'A tourism village profile website that showcases the history, culture, and beauty of the Prambanan Temple area. Built using React and Vite, it employs React Router to manage page navigation.',
    overviewText:
      'Switching between menus feels instantaneous without requiring a browser reload. Each cultural card is interactive — clicking it opens a pop-up with a detailed explanation — and the entire layout is fully responsive, adapting seamlessly from mobile screens to desktops. The website is automatically deployed to GitHub Pages whenever the code is updated.',

    background: {
      title: 'The problem',
      text: 'Information regarding the history, culture, and tourism potential of the Prambanan area is scattered across various sources. There is a need for a digital platform that can present tourism information in a structured, engaging, and easily accessible manner for visitors.',
    },
    myRole: {
      title: 'What I built',
      text: 'Developed a profile website for a tourism village using React. Responsibilities included building the user interface, structuring page components, implementing inter-page navigation, creating pop-up features for cultural information, and ensuring a responsive design.',
    },
    decisions:
      '*React* is used to build component-based interfaces, resulting in code that is more structured and easier to develop. *Vite* serves as the build tool, utilizing a default React template configuration, while *React Router* is implemented to manage navigation between pages without requiring a browser reload.',

    features: [
      { title: 'Instant navigation', text: 'React Router switches pages without a browser reload.' },
      { title: 'Cultural pop-ups', text: 'Each cultural card opens a pop-up with a detailed explanation.' },
      { title: 'Fully responsive', text: 'Adapts seamlessly from mobile screens to desktops.' },
      { title: 'Auto deploy', text: 'Deployed to GitHub Pages whenever the code is updated.' },
    ],

    desktopCaption: 'Home — Desktop',
    mobileCaption: 'Culture pop-up',
    mobileImage: '/image/projects/desa-wisata-popup.webp',
    result:
      'Successfully developed a tourism village profile website that presents information on the history, culture, and tourism potential of Prambanan. *The website features inter-page navigation, pop-up information on cultural cards, and a responsive design* accessible via both desktop and mobile devices.',

    nextTitle: 'Slicing Beton Precast *Pages*',
  },
  
  'futastone-beton-precast': {
    motion: 'precast',
    eyebrow: 'internship project for Futastone',
    title: ['Slicing Beton', 'Precast Pages'],
    label: 'Internship Project / 2026',
    intro:
      'The precast concrete category and subcategory pages of the Futastone website, sliced from a design into WordPress with Elementor.',

    // Tidak ada codeUrl, jadi tombol "View code" tidak ditampilkan
    liveUrl: 'https://futastone.com/produk/beton-precast/',

    category: 'Page Slicing',
    role: 'Slicing the precast concrete category & subcategory pages',
    tech: ['WordPress', 'Elementor'],
    deployment: 'Live on futastone.com, as part of the company website',

    overview:
      'An internship project at CV Futake Indonesia. I worked on one part of the Futastone website: the precast concrete category page and its subcategory pages.',
    overviewText:
      'The category page introduces the precast concrete range and leads visitors to each subcategory, such as guiding block, paving block, and roster. Each subcategory page then presents its own products, specifications, and frequently asked questions.',

    background: {
      title: 'The task',
      text: 'Futastone offers many kinds of precast concrete products. Each group needs its own page, so visitors can find the right product and read its details without searching through the whole catalogue.',
    },
    myRole: {
      title: 'What I built',
      text: 'Sliced the precast concrete category page and its subcategory pages from the design into WordPress using Elementor. The rest of the Futastone website is outside the scope of my work.',
    },
    decisions:
      'The pages are built with *Elementor* because the Futastone website runs on *WordPress*. Every subcategory follows *the same page structure,* so visitors always know where to find the products, specifications, and answers.',

    features: [
      { title: 'Category page', text: 'One page that gathers all precast concrete subcategories.' },
      { title: 'Subcategory pages', text: 'Products, specifications, and photos for each product group.' },
      { title: 'Responsive layout', text: 'The layout adapts from desktop to mobile screens.' },
      { title: 'WhatsApp contact', text: 'Visitors can ask about a product directly via WhatsApp.' },
    ],

    desktopCaption: 'Category page — Desktop',
    mobileCaption: 'Subcategory page — Mobile',
    mobileImage: '/image/projects/futastone-subkategori-mobile.webp',
    result:
      'The precast concrete category and subcategory pages are now live on the Futastone website. *Visitors can browse each product group, read its specifications, and contact the company* from both desktop and mobile devices.',

    nextTitle: 'IoT *Dashboard*',
  },
}