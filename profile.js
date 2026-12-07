// Put your image and PDF files under dist/assets, then add their relative paths here.
const profile = {
  name: 'Sujin Hong',
  role: 'Visiting Student Researcher',
  affiliation: 'MIT Laser Biomedical Research Center',
  education: 'M.S. Candidate · Dongguk University (expected Feb 2027)',
  bio: 'My graduate research focuses on synthesizing silver nanowires and using Raman spectroscopy to characterize and test SERS sensors. My other research includes continuum robotics and Raman analysis of acoustically levitated droplets at MIT.',
  photo: 'sujin-hong.jpg',
  emails: ['hongsj_21280@dgu.ac.kr', 'sujin812@mit.edu'],
  linkedin: 'https://www.linkedin.com/in/sujin-hong-66572a442/',
  resume: '',
};

const projectLinks = {
  vehicle: [{ label: 'MACARON team website', href: 'https://dgu-macaron.com/' }],
  sers: [{ label: 'Read the AgNW SERS paper', href: 'https://doi.org/10.1016/j.snb.2026.141043' }],
  mit: [
    { label: 'Watch a droplet being placed in the levitator', href: 'https://www.youtube.com/shorts/cWAKsPNOYS8' },
    { label: 'Watch a levitated PBS droplet evaporate', href: 'https://www.youtube.com/shorts/kGt2WpF3OJI' },
    { label: 'More demos on YouTube Shorts', href: 'https://www.youtube.com/@mecha_hong/shorts' },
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
    src: 'https://i.ytimg.com/vi/cWAKsPNOYS8/maxresdefault.jpg',
    alt: 'Video thumbnail for the acoustic levitation demonstration',
    caption: 'Acoustic levitation demonstration',
    videoUrl: 'https://www.youtube.com/shorts/cWAKsPNOYS8',
    videoLabel: 'Watch the levitation demo',
  }],
};
