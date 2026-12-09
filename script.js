const cases={
 vehicle: {
   kicker: '2021–2022 · MACARON, a project team within MAC',
   title: 'MACARON Autonomous Vehicle',
   role: 'Hardware / Operations Team Lead',
   summary: 'I spent two competition seasons with MACARON and served as Hardware / Operations Team Lead. I coordinated vehicle fabrication, hardware integration, maintenance, testing, and on-site competition operations.',
   question: 'How can a student-built autonomous platform become mechanically reliable and sensor-ready under real driving conditions?',
   roles: [
     'Designed the vehicle cowl in CAD and contributed to frame fabrication and assembly.',
     'Integrated sensors and worked on IMU/GPS communication and camera data processing.',
     'Coordinated field testing and iterative troubleshooting at Seoul National University FMTC.',
     'Organized hardware checks and competition preparation with the operations team.',
   ],
   flow: ['CAD and design', 'Vehicle fabrication', 'Sensor integration', 'FMTC field testing', 'Competition'],
   results: [
     'Grand Prize — 2022 Future Mobility Urban Challenge',
     'Silver Prize — 2021 International Student Creative Car Competition',
     'Team Award — 2022 Creative Capstone Design Competition, Korea Chamber of Commerce and Industry',
     'Excellence Award — 2022 IoT Home Appliance Consortium Capstone Design Competition, Dongguk University',
   ],
 },
 robot: {
   kicker: 'Graduate robotics research · Dongguk University',
   title: 'RamanScout — Continuum Arm Brake & Integration',
   role: 'Shape-memory alloy (SMA) brake development and integration',
   summary: 'RamanScout combines a quadruped with a continuum arm for sensing in confined spaces. I was responsible for developing the SMA brake and integrating it into the arm for the combined robot.',
   question: 'How can the continuum arm hold its configuration when deployed from a mobile quadruped?',
   roles: [
     'Designed and fabricated the SMA brake mechanism for the continuum arm.',
     'Evaluated the brake prototype in tensile testing.',
     'Integrated the brake into the arm and contributed to the quadruped–arm integration.',
   ],
   flow: ['Brake design and fabrication', 'Tensile testing', 'Integration with the continuum arm and quadruped'],
   resultHeading: 'Project status',
   results: ['The integrated system is shown in the operating demonstration.', 'Manuscript submission in progress.'],
 },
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

function linkedPreview({ src, href, label, icon }, className) {
  const link = element('a', '', className);
  link.href = href;
  link.setAttribute('aria-label', label);
  const image = photo({ src, alt: '' });
  image.loading = 'lazy';
  const badge = element('span', icon, 'video-preview-label');
  badge.setAttribute('aria-hidden', 'true');
  link.append(image, badge);
  return link;
}

function videoPreview({ src, videoUrl, videoLabel }, className) {
  return linkedPreview({ src, href: videoUrl, label: videoLabel, icon: '▶' }, className);
}

const coverVideos = {
  vehicle: projectVideos.vehicle[0],
  robot: projectVideos.robot[0],
};

function coverWithVideo({ src, alt }, video, className) {
  return videoPreview({
    src,
    videoUrl: videoUrl(video),
    videoLabel: alt ? `${video.label}. ${alt}` : video.label,
  }, className);
}

function videoUrl({ id, short }) {
  return short ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`;
}

function videoPoster({ id, poster }) {
  return poster ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

function videoGallery(videos, showPreview = true) {
  const gallery = element('div', '', 'video-gallery');
  for (const [index, video] of videos.entries()) {
    if (showPreview && index === 0) {
      gallery.append(videoPreview({
        src: videoPoster(video),
        videoUrl: videoUrl(video),
        videoLabel: video.label,
      }, 'video-preview video-demo-featured'));
    } else {
      const playLabel = !showPreview && videos.length > 1 ? `▶ Play ${index + 1}` : '▶ Play';
      const link = element('a', playLabel, 'video-demo');
      link.href = videoUrl(video);
      link.setAttribute('aria-label', video.label);
      gallery.append(link);
    }
  }
  return gallery;
}

for (const slot of document.querySelectorAll('[data-project-videos]')) {
  let videos = projectVideos[slot.dataset.projectVideos];
  if (slot.hasAttribute('data-video-thumbnails')) {
    const gallery = element('div', '', 'video-gallery video-gallery-compact');
    for (const video of videos) {
      gallery.append(coverWithVideo({ src: videoPoster(video) }, video, 'video-preview'));
    }
    slot.replaceWith(gallery);
    continue;
  }
  if (!slot.hasAttribute('data-video-links')) {
    const [featured, ...related] = videos;
    slot.parentElement.prepend(videoPreview({
      src: videoPoster(featured),
      videoUrl: videoUrl(featured),
      videoLabel: featured.label,
    }, 'video-preview cover'));
    videos = related;
  }
  if (videos.length) slot.replaceWith(videoGallery(videos, false));
  else slot.remove();
}

for (const cover of document.querySelectorAll('[data-video-cover]')) {
  const image = cover.querySelector('img');
  const [video] = projectVideos[cover.dataset.videoCover];
  cover.replaceWith(coverWithVideo(image, video, 'video-preview cover'));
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
  content.replaceChildren(element('p', project.kicker, 'eyebrow'), title);
  if (project.role) content.append(element('p', project.role, 'case-role'));
  content.append(element('p', project.summary));
  const relatedLinks = projectLinks[key] ?? [];
  if (relatedLinks.length) {
    const resources = element('div', '', 'links');
    for (const { label, href } of relatedLinks) {
      const link = element('a', label);
      link.href = href;
      if (href.startsWith('#')) link.addEventListener('click', () => dialog.close());
      resources.append(link);
    }
    content.append(resources);
  }
  const videos = projectVideos[key]?.filter(video => video !== coverVideos[key]);
  if (videos?.length) addSection('Video demonstrations', videoGallery(videos, !projectPhotos[key][0].videoUrl));
  addSection('Engineering question', element('p', project.question));
  addSection('My contributions', list(project.roles));
  addSection('Process', list(project.flow, 'ol'));
  addSection(project.resultHeading || 'Outcomes', list(project.results));
  if (project.relatedResearch) {
    addSection('Related tissue imaging work', element('p', project.relatedResearch));
  }

  const media = projectPhotos[key].slice(1);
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
    let preview;
    if (coverVideos[key]) {
      preview = coverWithVideo(cover, coverVideos[key], 'video-preview cover');
    } else if (key === 'sers') {
      preview = linkedPreview({
        src: cover.src,
        href: projectLinks.sers[0].href,
        label: 'Read the AgNW SERS paper',
        icon: '↗',
      }, 'video-preview paper-preview cover');
    } else {
      preview = cover.videoUrl ? videoPreview(cover, 'video-preview cover') : photo(cover, 'cover');
    }
    if (preview instanceof HTMLImageElement) {
      preview.loading = 'lazy';
      preview.addEventListener('error', () => preview.remove());
    }
    card.prepend(preview);
  }
  const button = card.querySelector('button');
  const hint = element('span', '', 'case-open-hint');
  hint.setAttribute('aria-hidden', 'true');
  const label = element('span', '', 'case-open-hint-label');
  label.append(element('span', '', 'case-open-icon'), element('span', 'Click to view'));
  hint.append(label);
  button.append(hint);
  button.addEventListener('click', () => {
    const bounds = card.getBoundingClientRect();
    const limitOffset = offset => Math.max(-12, Math.min(12, offset * .08));
    dialog.style.setProperty('--detail-x', limitOffset(bounds.left + bounds.width / 2 - innerWidth / 2) + 'px');
    dialog.style.setProperty('--detail-y', limitOffset(bounds.top + bounds.height / 2 - innerHeight / 2) + 'px');
    openCase(key);
  });
}

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => { document.body.style.overflow = ''; });
document.querySelector('#year').textContent = new Date().getFullYear();

const profileNameHeading = document.querySelector('.intro-copy h1');
if (profileNameHeading && 'IntersectionObserver' in window) {
  let nameLeftViewport = false;
  const nameObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      nameLeftViewport = true;
      profileNameHeading.classList.remove('name-returning');
    } else if (nameLeftViewport && entry.intersectionRatio >= .65) {
      nameLeftViewport = false;
      profileNameHeading.classList.add('name-returning');
    }
  }, { threshold: [0, .65] });
  nameObserver.observe(profileNameHeading);
}

const practiceCarousel = document.querySelector('.practice-carousel');
if (practiceCarousel) {
  const track = practiceCarousel.querySelector('.practice-track');
  const cards = [...track.children];
  const controls = practiceCarousel.querySelector('.practice-controls');
  const [previous, next] = controls.querySelectorAll('button');
  const position = controls.querySelector('.practice-position');
  const cardLeft = card => track.scrollLeft + card.getBoundingClientRect().left - track.getBoundingClientRect().left;
  const currentIndex = () => Math.round(track.scrollLeft / (cardLeft(cards[1]) - cardLeft(cards[0])));

  function updatePracticeControls() {
    const index = currentIndex();
    previous.setAttribute('aria-disabled', index <= 0);
    next.setAttribute('aria-disabled', index >= cards.length - 1);
    const label = `${index + 1} / ${cards.length}`;
    if (position.textContent !== label) position.textContent = label;
  }

  function movePracticeCard(direction) {
    const destination = cards[currentIndex() + direction];
    if (destination) track.scrollTo({ left: cardLeft(destination) });
  }

  previous.addEventListener('click', () => movePracticeCard(-1));
  next.addEventListener('click', () => movePracticeCard(1));

  let lastWheelTime = -Infinity;
  let wheelDirection = 0;
  let wheelDistance = 0;
  let wheelMoved = false;
  track.addEventListener('wheel', event => {
    if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;

    const direction = Math.sign(event.deltaY);
    if (event.timeStamp - lastWheelTime > 180 || direction !== wheelDirection) {
      wheelDistance = 0;
      wheelMoved = false;
    }
    lastWheelTime = event.timeStamp;
    wheelDirection = direction;

    if (!wheelMoved && !cards[currentIndex() + direction]) return;
    event.preventDefault();
    if (wheelMoved) return;

    const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : track.clientWidth;
    wheelDistance += Math.abs(event.deltaY) * (event.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? 1 : unit);
    if (wheelDistance >= 28) {
      movePracticeCard(direction);
      wheelMoved = true;
    }
  }, { passive: false });
  track.addEventListener('scroll', updatePracticeControls, { passive: true });
  addEventListener('resize', updatePracticeControls, { passive: true });
  updatePracticeControls();
  controls.hidden = false;
}

const chapterNav = document.querySelector('.chapter-index');
if (chapterNav) {
  const track = chapterNav.querySelector('.chapter-track');
  const chapterLabel = chapterNav.querySelector('.chapter-current');
  const chapterCount = chapterNav.querySelector('.chapter-count');
  const previous = chapterNav.querySelector('[data-chapter-previous]');
  const next = chapterNav.querySelector('[data-chapter-next]');
  const chapters = Array.from(document.querySelectorAll('main > section[id]'), section => ({
    section,
    anchor: '#' + section.id,
    heading: section.id === 'overview' ? 'Overview' : section.querySelector('h2').textContent,
  }));

  const segments = chapters.map(({ anchor, heading }) => {
    const link = element('a', '', 'chapter-segment');
    link.href = anchor;
    link.title = heading;
    link.setAttribute('aria-label', heading);
    track.append(link);
    return link;
  });
  track.style.setProperty('--chapter-count', chapters.length);

  let active = -1;
  let pendingFrame = 0;
  const formatNumber = number => String(number).padStart(2, '0');

  function setChapterControl(control, chapter) {
    if (chapter) {
      control.href = chapter.anchor;
      control.removeAttribute('aria-disabled');
    } else {
      control.removeAttribute('href');
      control.setAttribute('aria-disabled', 'true');
    }
  }

  function updateChapter() {
    pendingFrame = 0;
    const readingLine = Math.min(142, innerHeight * .24);
    const tops = chapters.map(({ section }) => section.getBoundingClientRect().top);
    const destination = Math.max(0, tops.findLastIndex(top => top <= readingLine));
    if (destination === active) return;

    // A small margin prevents repeated changes while scrolling near a boundary.
    const margin = 10;
    if (active >= 0 && destination > active && tops[destination] > readingLine - margin) return;
    if (active >= 0 && destination < active && tops[active] <= readingLine + margin) return;

    const chapter = chapters[destination];
    if (active >= 0) {
      chapters[active].section.classList.remove('chapter-entering');
      segments[active].removeAttribute('aria-current');
      chapter.section.dataset.direction = destination < active ? 'back' : 'forward';
      chapter.section.classList.add('chapter-entering');
    }
    active = destination;
    segments[active].setAttribute('aria-current', 'location');
    chapterLabel.textContent = chapter.heading;
    chapterCount.textContent = formatNumber(active + 1) + ' / ' + formatNumber(chapters.length);
    track.style.setProperty('--chapter-active', active);
    setChapterControl(previous, chapters[active - 1]);
    setChapterControl(next, chapters[active + 1]);
  }

  function scheduleChapterUpdate() {
    if (!pendingFrame) pendingFrame = requestAnimationFrame(updateChapter);
  }

  chapterNav.hidden = false;
  updateChapter();
  addEventListener('scroll', scheduleChapterUpdate, { passive: true });
  addEventListener('resize', scheduleChapterUpdate, { passive: true });
}
