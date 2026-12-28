// All page copy lives here. Edit text in this file, not in the components.

export const navLinks = [
  { label: 'Home', href: '#top', id: 'navHome' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Path', href: '#timeline' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  eyebrow: 'Welcome, this is',
  name: 'Mohamed Khodeir',
  role: 'React Front-End Developer & IoT Engineer',
  copy: `Computer Science & AI student who builds web apps in React: a private ERP front end, an e-commerce storefront on a live API, and a crop planner built on NASA climate data.`,
  actions: [
    { label: 'See my projects', href: '#projects', variant: 'btn1' },
    { label: 'Get in touch', href: '#contact', variant: 'btn2' },
  ],
}

export const about = {
  eyebrow: '01 . Profile',
  title: 'About Me',
  sub: `Where I'm based, what I'm studying, and what I'm building toward.`,
  paragraphs: [
    'An ambitious and dedicated undergraduate Computer Science and Artificial Intelligence student with a strong foundation in programming languages and networking concepts.',
    'Most of that work is React now: components, routing and context on real data. I work on a private ERP project with a small team, and I keep shipping side projects that pull live APIs, from an e-commerce catalogue to NASA climate data.',
  ],
  facts: [
    { label: 'Based in', value: 'Tanta, Egypt' },
    { label: 'Currently', value: '2nd Year - Faculty of Computers & AI' },
    { label: 'Languages', value: 'Arabic (Native) . English (Fluent)' },
  ],
}

export const skills = {
  eyebrow: '02 . Toolkit',
  title: 'Skills & Competencies',
  sub: 'The languages and fundamentals I work with, from firmware-level thinking to the browser.',
  groups: [
    {
      title: 'Front-End - React',
      items: [
        'React 19',
        'Vite',
        'React Router',
        'Context API',
        'Axios & REST APIs',
        'Formik + Yup',
        'JavaScript ES6+',
        'HTML5 & CSS3',
        'Bootstrap',
      ],
    },
    {
      title: 'Back-End & Data',
      items: ['Node.js & Express', 'SQL & SQLite', 'Python', 'Java', 'Git & GitHub'],
    },
    {
      title: 'Core Competencies',
      items: [
        'Computer Networks',
        'IoT Fundamentals',
        'AI Model Training',
        'Web Development Fundamentals',
      ],
    },
    {
      title: 'In Progress',
      items: ['Full-Stack Development', 'Data Structures', 'Intelligent Systems'],
    },
  ],
}

export const projects = {
  eyebrow: '03 . Built',
  title: 'Projects',
  sub: 'What I have built so far - from a React storefront on a live API to a crop planner built on NASA climate data.',
  items: [
    {
      badge: 'React',
      state: 'Runs locally, not hosted yet',
      name: 'FreshCart',
      kicker: 'Storefront on a live e-commerce API',
      copy: 'A React course project I extended with real sign-in and live product data from the RouteMisr e-commerce API.',
      points: [
        'Sign-in against the RouteMisr REST API with Axios; the session is kept in localStorage and restored through a React Context provider.',
        'Product list loaded from the API with loading and error states.',
        'Routes for Home, Products, Brands, Cart, Login and Register, with Formik and Yup validating the auth forms.',
      ],
      stack: ['React 19', 'Vite', 'React Router', 'Context API', 'Axios', 'Formik + Yup'],
    },
    {
      badge: 'React + NASA data',
      state: 'Code on GitHub, demo not hosted',
      name: 'FloraX Planner',
      kicker: 'NASA Space Apps project',
      copy: 'Draw a farm on the map, give it soil and water data, and get crop suitability, irrigation and rotation guidance instead of guesswork.',
      points: [
        'Farm zones drawn as polygons on a Leaflet map, each with its own climate profile.',
        'NASA POWER daily archive per zone (temperature, solar radiation, rainfall) with the FAO-56 Penman-Monteith reference evapotranspiration.',
        'FAO crop database with salinity tolerance and water needs per crop, and a rotation planner that explains the water saving.',
        'Evaluated on three soil and water scenarios using a 55-feddan farm profile in Menoufia.',
      ],
      stack: ['React', 'Vite', 'Leaflet', 'NASA POWER API', 'FAO crop data'],
      links: [
        { label: 'View the code', href: 'https://github.com/mohamedkoider123-coder/NASA-Project' },
      ],
    },
    {
      badge: 'Private project',
      state: 'No public link',
      name: 'Private ERP System',
      kicker: 'Orders, inventory and invoicing',
      copy: 'A private ERP project built with a small team. No client data, company name or source code is shown here, so this is the summary only.',
      points: [
        'Purchase and sales orders, inventory and invoicing in one system.',
        'Product records with units of measure, and a currency per invoice.',
        'Arabic RTL interface built for warehouse staff.',
        'Built together with a small development team.',
      ],
      stack: ['React', 'Express', 'Node.js', 'SQLite'],
    },
    {
      badge: 'JavaScript',
      state: 'Code on GitHub',
      name: 'Weather Forecast',
      kicker: 'Vanilla JavaScript on the WeatherAPI',
      copy: 'A small app built to practise async requests and page state without a framework.',
      points: [
        'Three-day forecast from the WeatherAPI endpoint with fetch, error handling and a loading state.',
        'Page theme switches with the weather: sunny, rainy, snowy or cloudy.',
        'Search by city name or by current location, with Cairo as the fallback.',
      ],
      stack: ['JavaScript', 'Fetch API', 'CSS'],
      links: [{ label: 'View the code', href: 'https://github.com/mohamedkoider123-coder/weatherapi' }],
    },
  ],
}

export const experience = {
  eyebrow: '04 . Field Work',
  title: 'Experience',
  sub: 'Hands-on roles alongside my studies, across development and community work.',
  items: [
    {
      logo: 'gdg-bracket.svg',
      alt: 'Google Developer Groups On Campus',
      brand: true,
      tag: 'GDG On Campus . Menoufia National University . 2025 - Present',
      role: 'PR Head',
      body: 'Lead public relations for the Google Developer Groups On Campus chapter at Menoufia National University: connecting students, sponsors and the wider tech community, and supporting outreach, branding and communication for chapter events.',
      specs: [
        ['Role', 'PR Head'],
        ['Chapter', 'GDG On Campus, MNU'],
        ['Location', 'Menoufia, Egypt'],
        ['Status', 'Ongoing'],
      ],
    },
    {
      logo: 'eye.jpeg',
      alt: 'Egyptians Youth Entity logo',
      ghost: 'EYE',
      tag: 'EYE . Ministry of Youth & Sports of Egypt . Jul 2026 . Present',
      role: 'Organizational Relations (OR) Specialist',
      body: 'Member of the Organizational Relations Committee within the Egyptian Youth Entity, responsible for managing and organizing events and collective community work.',
      specs: [
        ['Committee', 'Organizational Relations'],
        ['Type', 'Part-time, Hybrid'],
        ['Location', 'Egypt'],
        ['Status', 'Ongoing'],
      ],
    },
  ],
}

export const education = {
  eyebrow: '05 . Path',
  title: 'Education',
  sub: 'The academic foundation behind everything I build.',
  items: [
    {
      icon: 'fa-solid fa-brain',
      ghost: 'UNI',
      tag: 'Menofia National University . 2025 - Present',
      title: 'BSc Computer Science & Artificial Intelligence',
      body: 'Currently entering my 2nd academic year, focused on core computer science fundamentals, data structures, and intelligent systems.',
      specs: [
        ['Year', 'Sophomore'],
        ['Focus', 'Data Structures & AI'],
        ['Status', 'In Progress'],
      ],
    },
    {
      icon: 'fa-solid fa-graduation-cap',
      ghost: 'HS',
      tag: 'Tanta, Egypt . Graduated 2025',
      title: 'High School Diploma',
      body: 'Completed the Mathematical Sciences track with a cumulative grade of 80.00%, building the analytical base for engineering study.',
      specs: [
        ['Track', 'Mathematical Sciences'],
        ['Grade', '80.00%'],
        ['Status', 'Graduated'],
      ],
    },
    {
      icon: 'fa-solid fa-code',
      ghost: 'WEB',
      tag: 'Professional Training . Codeify',
      title: 'Full-Stack Web Development',
      body: 'Front-end and back-end web technologies, with a training period at Codeify. Working through the programme alongside my own React projects.',
      specs: [
        ['Scope', 'Front-end + Back-end'],
        ['Provider', 'Codeify'],
        ['Status', 'In Progress'],
      ],
    },
  ],
}

export const certifications = {
  eyebrow: '06 . Proof',
  title: 'Certifications',
  sub: 'Verified credentials - tap any card to open the certificate full size.',
  items: [
    {
      image: 'cert-networking.jpeg',
      alt: 'Computer Networking certificate - Mohamed Khodair',
      badge: 'Completed',
      issuer: 'Cisco Networking Academy',
      title: 'Computer Networking Certification',
      body: 'Fundamental knowledge of network architectures, protocols, routing, switching, and configuration principles using simulation tools.',
      meta: [{ text: 'Joint University Program' }],
    },
    {
      image: 'cert-iot.jpeg',
      alt: 'Introduction to IoT and Digital Transformation certificate - Mohamed Khodair',
      badge: 'Completed',
      issuer: 'Cisco Networking Academy . ELCC Academy',
      title: 'Introduction to IoT & Digital Transformation',
      body: 'Foundational concepts of interconnected devices, data collection, and digital transformation across industries.',
      meta: [
        { text: '08 Jul 2026' },
        {
          label: 'View',
          href: 'https://www.netacad.com/certificates/?issuanceId=dedc3bab-29c1-42bc-9f7d-4e0c329ac329',
        },
      ],
    },
  ],
}

export const contact = {
  eyebrow: '07 . Signal',
  title: 'Get In Touch',
  sub: 'Open to front-end roles, internships and freelance work in React and full-stack web development.',
  items: [
    {
      icon: 'fa-solid fa-envelope',
      href: 'mailto:mohamed.koider123@gmail.com',
      label: 'Email',
      value: 'mohamed.koider123@gmail.com',
    },
    {
      icon: 'fa-solid fa-phone',
      href: 'tel:+201208285876',
      label: 'Phone',
      value: '+20 120 828 5876',
    },
    {
      icon: 'fa-brands fa-github',
      href: 'https://github.com/mohamedkoider123-coder',
      label: 'GitHub',
      value: 'mohamedkoider123-coder',
      external: true,
    },
    {
      icon: 'fa-brands fa-linkedin',
      href: 'https://linkedin.com/in/mohamed-khodair-mohamed',
      label: 'LinkedIn',
      value: 'mohamed-khodair-mohamed',
      external: true,
    },
  ],
}

// Project card media. FloraX is a real screenshot of the running app;
// the other three are designed tiles because no screenshot exists / may be shown.
export const projectMedia = {
  FreshCart: {
    src: 'proj-freshcart.jpg',
    alt: 'FreshCart project tile: the wordmark, a shopping bag icon and the React, Vite, Axios, Context API and Formik + Yup stack chips.',
    note: 'Illustrative preview',
  },
  'FloraX Planner': {
    src: 'proj-florax.jpg',
    alt: 'Screenshot of the FloraX Planner dashboard in demo mode, showing the sample Nile Delta farm with its climate and soil summary.',
    note: 'Demo mode, sample farm',
  },
  'Private ERP System': {
    src: 'proj-erp.jpg',
    alt: 'Abstract ERP dashboard illustration: an activity chart, a records list, module tiles and a ledger table, with no real data.',
    note: 'Illustrative preview',
  },
  'Weather Forecast': {
    src: 'proj-weather.jpg',
    alt: 'Screenshot of the Weather Forecast app interface showing a three-day forecast layout.',
    note: 'Layout preview',
  },
}

export const marquee = [
  'React 19', 'Vite', 'React Router', 'Context API', 'Axios', 'Formik + Yup',
  'JavaScript ES6+', 'HTML5 & CSS3', 'Node.js', 'Express', 'SQL', 'Python', 'Java',
  'Git & GitHub', 'IoT Fundamentals', 'Cisco Networking',
]
