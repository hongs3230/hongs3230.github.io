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
};

const projectVideos = {
  vehicle: [{ id: 'y3eJ750-SPw', label: 'MACARON autonomous driving mission highlights' }],
  robot: [
    { id: 'PyTny0VdAX4', label: 'RamanScout integrated robot demonstration' },
    { id: 'khtk7o4yeNQ', label: 'Shape-memory alloy brake tensile test' },
  ],
  umbrella: [
    { id: 'VgxE9sFBZdo', label: 'Umbrella Buddy final presentation', poster: 'umbrella-storage.webp' },
    { id: '3p98ud6y9bo', label: 'Umbrella Buddy in 59 seconds', short: true },
  ],
  turtlebot: [{ id: '7Tr1HW-5cbM', label: 'TurtleBot navigation demonstration', short: true }],
  vacuum: [{ id: 'gCyWbMDir_0', label: 'Watch the leg-assisted vacuum demo', short: true }],
  'line-follower': [{ id: '-IDINoGhkSo', label: 'Watch the line-following robot demo', short: true }],
  mit: [
    { id: 'mmJwmMDoBis', label: 'Droplet transfer between two acoustic levitators', short: true },
  ],
  resqbot: [{ id: 'Rfoh36dUj_c', label: 'ResQBot prototype demonstration' }],
  'robotic-arm': [{ id: 'j3z4sJhBGJ0', label: 'Block stacking practice' }],
  'mini-pupper': [{ id: 'RjZEYN5oIKY', label: 'Mini Pupper demonstration' }],
  unitree: [
    { id: 'PRP7Ex1tLNI', label: 'PiPER arm mounted on a Unitree quadruped' },
    { id: 'iLjEuiuDHjE', label: 'Autonomous mapping with Unitree' },
  ],
};

// Example: vehicle: [{ src: 'vehicle-test.jpg', alt: 'Vehicle at FMTC', caption: 'Field testing at FMTC' }]
// The first image is the project card cover. Additional images appear in the case study.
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
  ],
  robot: [
    {
      src: 'continuum-alternative.webp',
      alt: 'White segmented continuum robot prototype bending in an S shape',
    },
    {
      src: 'sma-brake.webp',
      alt: 'Circular shape-memory alloy brake prototype with wired actuator elements',
      caption: 'Shape-memory alloy brake prototype',
    },
  ],
  sers: [{
    src: 'agnw-sem-samples.webp',
    alt: 'Silver nanowire samples mounted on a circular holder for SEM imaging',
    caption: 'AgNW samples prepared for scanning electron microscopy (SEM)',
  }],
  mit: [{
    src: 'https://i.ytimg.com/vi/kGt2WpF3OJI/hqdefault.jpg',
    alt: 'Video thumbnail for the acoustic levitation demonstration',
    caption: 'Levitated droplet evaporation',
    videoUrl: 'https://www.youtube.com/shorts/kGt2WpF3OJI',
    videoLabel: 'Watch the droplet evaporation demo',
  }],
};
