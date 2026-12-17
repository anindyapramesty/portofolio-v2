// Isi halaman detail project. Kuncinya harus sama dengan "slug" di projects.js
// Teks di antara tanda *bintang* tampil miring.

export const details = {
  'iot-dashboard': {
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
}