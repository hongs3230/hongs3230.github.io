const cases={
 vehicle:{kicker:'2021—2022 · Autonomous Driving Competition Team',title:'Autonomous Vehicle',summary:'A two-year, full-stack engineering effort spanning vehicle fabrication, sensor integration, data processing, and iterative field testing.',question:'How can a student-built autonomous platform become mechanically reliable and sensor-ready under real driving conditions?',roles:['Vehicle cowl design','Frame fabrication and assembly','IMU / GPS communication','Camera data processing','Sensor integration','Field testing and troubleshooting'],flow:['CAD & design','Frame fabrication','Sensor mounting','FMTC testing','Competition'],results:['Grand Prize — 2022 Future Mobility Urban Challenge','Silver Prize — 2021 International Student Creative Car Competition','Team Award — 2022 Creative Capstone Design Competition, Korea Chamber of Commerce and Industry','Excellence Award — 2022 IoT Home Appliance Consortium Capstone Design Competition, Dongguk University'],media:['CAD / cowl design','Frame fabrication','Field test at FMTC']},
 robot:{kicker:'2024—Present · Robotics Research',title:'Continuum Robot',summary:'A continuum robotic platform developed through the complete engineering cycle—from mechanical concept and actuation to experimental validation and chemical sensing.',question:'How can a compact continuum mechanism combine controllable motion with an integrated chemical sensing payload?',roles:['Mechanical architecture and CAD','Prototype fabrication','SMA / brake mechanism development','Motion and actuation testing','Raman / SERS sensor integration'],flow:['Concept','CAD','Prototype','Actuation','Testing','Sensing integration'],results:['Established a repeatable design–build–test workflow','Developed and evaluated actuation mechanisms','Extended the platform toward robotic chemical sensing'],media:['CAD & mechanism','Actuation prototype','SERS integration']},
 sers:{kicker:'2024—Present · Sensor Development',title:'AgNW-Based SERS Sensor',summary:'A high-sensitivity SERS platform built with silver nanowire networks and characterized from fabrication through spatial Raman mapping.',question:'How can an AgNW network provide sensitive, spatially informative, and repeatable Raman enhancement?',roles:['Ag nanowire synthesis','SERS substrate fabrication','Surface modification','Raman spectroscopy and mapping','AFM / SEM characterization','Data processing','Robotic sensor integration'],flow:['AgNW synthesis','Fabrication','Surface treatment','Raman measurement','Mapping','Characterization'],results:['Evaluated sensitivity and signal reproducibility','Characterized spatial hotspot distributions','Extended the sensor toward robotic chemical sensing'],media:['SEM / AFM characterization','Raman spectrum','Mapping heatmap']},
 mit: {
   kicker: 'MIT Laser Biomedical Research Center · Ongoing research',
   title: 'Acoustic Levitation & Raman',
   summary: 'I use a custom-built 785 nm confocal Raman system to study how drying on quartz and drying in acoustic levitation affect the distribution of glucose-related signals in dried droplets.',
   question: 'How does the drying method affect the spatial uniformity and measurement repeatability of Raman signals?',
   roles: [
     'Repaired the acoustic levitation setup and installed it on an optical table for droplet-drying experiments.',
     'Designed the glucose concentration series and established a way to recover fully dried levitated samples onto quartz.',
     'Processed Raman spectra using quartz background subtraction, baseline correction, and band-area integration.',
     'Compared datasets collected at different acquisition times and identified sampling position and focus as sources of measurement variation.',
   ],
   flow: [
     'Run a pilot comparison of droplet drying on quartz and in acoustic levitation.',
     'Prepare a glucose concentration series and recover the fully dried samples.',
     'Compare spectra from the center and edge of each dried deposit.',
   ],
   resultHeading: 'Findings and next steps',
   results: [
     'The pilot comparison showed that drying time alone was insufficient to explain differences in Raman intensity.',
     'Glucose-related measurements were sensitive to sampling position and focus. The next step is to standardize both before comparing spatial uniformity and repeatability across independent droplets.',
   ],
   relatedResearch: 'In a separate tissue imaging study at MIT, I mapped tissue sections with Raman spectroscopy before performing MLH1 immunohistochemical (IHC) staining. I aligned the stained microscopy images with the Raman maps to link spatial Raman measurements with cell-level IHC labels.',
 }
};
const dialog = document.querySelector('#case-dialog');
const content = document.querySelector('#case-content');

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function photo({ src, alt }, className) {
  const image = element('img', '', className);
  image.src = src;
  image.alt = alt;
  return image;
}

function videoPreview(item, className) {
  const link = element('a', '', className);
  link.href = item.videoUrl;
  link.append(photo({ ...item, alt: '' }), element('span', '▶ ' + item.videoLabel, 'video-preview-label'));
  return link;
}

function videoGallery(videos) {
  const gallery = element('div', '', 'video-gallery');
  for (const { id, label, short } of videos) {
    const url = short ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`;
    const link = element('a', '', 'video-demo');
    link.href = url;
    const frame = element('span', '', 'video-preview');
    const image = photo({ src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, alt: '' });
    image.loading = 'lazy';
    const play = element('span', '▶', 'video-preview-label');
    play.setAttribute('aria-hidden', 'true');
    frame.append(image, play);
    link.append(frame, element('span', label));
    gallery.append(link);
  }
  return gallery;
}

for (const slot of document.querySelectorAll('[data-project-videos]')) {
  const videos = projectVideos[slot.dataset.projectVideos];
  slot.replaceWith(videoGallery(videos));
}

const fields = ['name', 'role', 'affiliation', 'education', 'bio'];
for (const field of fields) {
  document.querySelectorAll('[data-' + field + ']').forEach(node => {
    node.textContent = profile[field];
  });
}
document.title = profile.name + ' — Engineering Portfolio';

const portrait = document.querySelector('[data-portrait]');
portrait.firstElementChild.textContent = profile.name.split(/\s+/).map(part => part[0]).slice(0, 2).join('');
if (profile.photo) {
  const image = photo({ src: profile.photo, alt: profile.name });
  image.onload = () => portrait.replaceChildren(image);
}

const links = document.querySelector('[data-profile-links]');
const profileLinks = [
  ...profile.emails.map(email => [email, 'mailto:' + email]),
  ['LinkedIn', profile.linkedin],
  ['Resume (PDF)', profile.resume],
];
for (const [label, href] of profileLinks) {
  if (!href) continue;
  const link = element('a', label);
  link.href = href;
  links.append(link);
}
links.hidden = links.childElementCount === 0;
document.querySelector('[data-contact-nav]').hidden = links.hidden;

function addSection(title, body) {
  const section = element('section', '', 'case-block');
  section.append(element('h3', title), body);
  content.append(section);
}

function list(items, tag = 'ul') {
  const node = element(tag);
  for (const item of items) node.append(element('li', item));
  return node;
}

function openCase(key) {
  const project = cases[key];
  const title = element('h2', project.title);
  title.id = 'case-title';
  content.replaceChildren(element('p', project.kicker, 'eyebrow'), title, element('p', project.summary));
  const relatedLinks = projectLinks[key] ?? [];
  if (relatedLinks.length) {
    const resources = element('div', '', 'links');
    for (const { label, href } of relatedLinks) {
      const link = element('a', label);
      link.href = href;
      resources.append(link);
    }
    content.append(resources);
  }
  const videos = projectVideos[key];
  if (videos) addSection('Video demonstrations', videoGallery(videos));
  addSection('Engineering question', element('p', project.question));
  addSection('My contributions', list(project.roles));
  addSection('Process', list(project.flow, 'ol'));
  addSection(project.resultHeading || 'Outcomes', list(project.results));
  if (project.relatedResearch) {
    addSection('Related tissue imaging work', element('p', project.relatedResearch));
  }

  const media = projectPhotos[key].filter(item => !item.videoUrl);
  if (media.length) {
    const gallery = element('div', '', 'media-gallery');
    for (const item of media) {
      const figure = element('figure');
      figure.append(photo(item));
      if (item.caption) figure.append(element('figcaption', item.caption));
      gallery.append(figure);
    }
    addSection('Project images', gallery);
  }

  dialog.showModal();
  document.body.style.overflow = 'hidden';
}

for (const card of document.querySelectorAll('[data-project]')) {
  const key = card.dataset.project;
  const cover = projectPhotos[key][0];
  if (cover) {
    const preview = cover.videoUrl ? videoPreview(cover, 'video-preview cover') : photo(cover, 'cover');
    const image = cover.videoUrl ? preview.querySelector('img') : preview;
    image.loading = 'lazy';
    if (!cover.videoUrl) image.addEventListener('error', () => image.remove());
    card.prepend(preview);
  }
  card.querySelector('button').addEventListener('click', () => openCase(key));
}

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => { document.body.style.overflow = ''; });
document.querySelector('#year').textContent = new Date().getFullYear();
