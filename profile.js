// Put your image and PDF files under dist/assets, then add their relative paths here.
const profile = {
  name: 'Sujin Hong',
  role: 'Visiting Student Researcher',
  affiliation: 'MIT Laser Biomedical Research Center',
  education: 'M.S. Candidate · Dongguk University (expected Feb 2027)',
  bio: 'I build and test mechanical prototypes, integrate hardware and sensors, and use experimental data to troubleshoot systems. My experience includes lab instrumentation, field testing, and leading hands-on engineering teams.',
  photo: 'sujin-hong.jpg',
  emails: ['hongsj_21280@dgu.ac.kr', 'sujin812@mit.edu'],
  linkedin: 'https://www.linkedin.com/in/sujin-hong-66572a442/',
  resume: '',
};

const projectLinks = {
  vehicle: [
    { label: 'MACARON team website', href: 'https://dgu-macaron.com/' },
    { label: 'MAC club leadership', href: '#mac-club' },
  ],
  sers: [{ label: 'Read the AgNW SERS paper', href: 'https://doi.org/10.1016/j.snb.2026.141043' }],
  mit: [
    { label: 'More demos on YouTube Shorts', href: 'https://www.youtube.com/@mecha_hong/shorts' },
  ],
};

const projectVideos = {
  vehicle: [{ id: 'y3eJ750-SPw', label: 'MACARON autonomous driving mission highlights' }],
  robot: [
    { id: 'PyTny0VdAX4', label: 'RamanScout integrated robot demonstration' },
    { id: 'GDZm9RIosMo', label: 'Continuum robot prototype v1' },
    { id: 'b-d-60Zv80E', label: 'Continuum robot laser targeting challenge', short: true },
  ],
  umbrella: [
    { id: 'VgxE9sFBZdo', label: 'Umbrella Buddy final presentation', poster: 'umbrella-storage.webp' },
    { id: '3p98ud6y9bo', label: 'Umbrella Buddy in 59 seconds', short: true },
  ],
  vacuum: [{ id: 'gCyWbMDir_0', label: 'Leg-assisted vacuum prototype demonstration', short: true }],
  turtlebot: [{ id: '7Tr1HW-5cbM', label: 'TurtleBot navigation demonstration', short: true }],
  'sma-brake': [
    { id: 'khtk7o4yeNQ', label: 'SMA brake tensile test', poster: 'sma-brake.webp' },
    { id: '-RCMHBVOgP4', label: 'SMA actuation with Arduino', short: true },
  ],
  mit: [
    { id: 'mmJwmMDoBis', label: 'Droplet transfer between two acoustic levitators', short: true },
    { id: 'cWAKsPNOYS8', label: 'Placing a droplet in the levitator', short: true },
    { id: 'JQ6WTgv3h2M', label: 'Laser on a PBS droplet', short: true },
    { id: 'kGt2WpF3OJI', label: 'Levitated PBS droplet evaporation', short: true },
    { id: '4YGaOCwW7E4', label: 'Minimum DI water droplet', short: true },
    { id: 'zyytTD3n778', label: 'Maximum DI water droplet', short: true },
    { id: 'Sv3MRxSllaI', label: 'Voltage adjustment for stable levitation', short: true },
    { id: 'uOFFjvx4vM4', label: 'Acoustically levitated flower', short: true },
  ],
  resqbot: [{ id: 'Rfoh36dUj_c', label: 'ResQBot prototype demonstration' }],
  'robotic-arm': [{ id: 'j3z4sJhBGJ0', label: 'Block stacking practice' }],
  'mini-pupper': [{ id: 'RjZEYN5oIKY', label: 'Mini Pupper demonstration' }],
  'line-follower': [{ id: '-IDINoGhkSo', label: 'Line-following robot demonstration', short: true }],
  piper: [
    { id: 'S3Rnd7kqgMQ', label: 'PiPER pick-and-place task' },
    { id: 'PRP7Ex1tLNI', label: 'Repeat motion with PiPER on Unitree' },
    { id: '2D_GOmNwsr4', label: 'PiPER on a Unitree quadruped', short: true },
  ],
  unitree: [
    { id: 'iLjEuiuDHjE', label: 'Autonomous mapping with Unitree' },
    { id: 'lQfa3mZ0ipk', label: 'Two Unitree robots collaborating' },
  ],
};

// Example: vehicle: [{ src: 'vehicle-test.jpg', alt: 'Vehicle at FMTC', caption: 'Field testing at FMTC' }]
// The first image also appears on the project card.
const projectPhotos = {
  vehicle: [
    {
      src: 'vehicle-cowl-installed.webp',
      alt: 'MACARON’s autonomous competition vehicle with an orange, black, and white body shell',
      caption: 'Completed vehicle with the cowl installed',
    },
    {
      src: 'vehicle-cowl-cad.webp',
      alt: 'CAD model of the vehicle cowl showing its outer panels and wheel openings',
      caption: 'Vehicle cowl CAD model',
    },
    {
      src: 'vehicle-frame.jpg',
      alt: 'Metal frame mounted on the student-built vehicle chassis',
      caption: 'Vehicle frame during assembly',
    },
  ],
  robot: [{
    src: 'continuum-alternative.webp',
    alt: 'White segmented continuum robot prototype bending in an S shape',
    caption: 'Continuum robot prototype in a bent configuration',
  }],
  sers: [{
    src: 'agnw-sem-samples.webp',
    alt: 'Silver nanowire samples mounted on a circular holder for SEM imaging',
    caption: 'AgNW samples prepared for scanning electron microscopy (SEM)',
  }],
  mit: [{
    src: 'https://i.ytimg.com/vi/mmJwmMDoBis/hqdefault.jpg',
    alt: 'Video thumbnail for the acoustic levitation demonstration',
    caption: 'Droplet transfer between two acoustic levitators',
    videoUrl: 'https://www.youtube.com/shorts/mmJwmMDoBis',
    videoLabel: 'Watch the droplet transfer demo',
  }],
};
