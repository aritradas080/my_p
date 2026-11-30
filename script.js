'use strict';

const github = 'https://github.com/aritradas080/';
const projects = [
  { title: 'Finding vehicles in LiDAR point clouds', category: 'vision', label: 'Computer vision · 3D perception', description: 'A geometry-based vehicle detection pipeline combining voxel downsampling, RANSAC ground removal, DBSCAN clustering, and PCA bounding boxes, with cross-frame association.', stack: ['LiDAR', 'RANSAC', 'DBSCAN', 'PCA'], repo: 'Finding-Vehicles-in-LiDAR-Point-Clouds', art: 'lidar' },
  { title: 'Lane Keeping Assistance', category: 'vision', label: 'Computer vision · Lane tracking', description: 'Detecting and tracking lane boundaries in recorded driving videos using perspective transforms and polynomial fitting, with estimated lane-relative vehicle offset.', stack: ['Python', 'OpenCV', 'NumPy'], repo: 'Lane-Keeping-Assistance', art: 'lanes' },
  { title: 'Autonomous frontier exploration', category: 'robotics', label: 'Robotics · Motion planning', description: 'A global–local planning framework for continuous frontier-based robot exploration.', stack: ['ROS 2', 'Python', 'scikit-learn'], repo: 'A-Global-Local-Planning-Framework-for-Continuous-Frontier-Based-Robot-Exploration', art: 'exploration' },
  { title: 'Reconstructing the world in 3D', category: 'vision', label: 'Computer vision · 3D reconstruction', description: 'Exploring structure from motion: recovering three-dimensional structure from image observations.', stack: ['Meshroom', 'OpenCV', 'Python'], repo: 'Structure-from-Motion', art: 'reconstruction' },
  { title: 'A closer look at malaria cells', category: 'ai', label: 'Medical imaging · Deep learning', description: 'A hybrid CNN architecture combining EfficientNetB0, attention, and spatial pyramid pooling for malaria cell classification.', stack: ['EfficientNetB0', 'CBAM', 'Feature fusion'], repo: 'Malaria-Cell-Identification-Hybrid-CNN-Architecture-with-Spatial_Pyramid-Pooling-', art: 'cells' },
  { title: 'Mapping while moving', category: 'robotics', label: 'Robotics · Probabilistic estimation', description: 'Extending Extended Kalman Filter localization to SLAM, building a map while estimating the robot’s position.', stack: ['EKF', 'SLAM', 'Robotics'], repo: 'Probabilistic-Robotics-Course-Lab-Assignments/tree/main/PR_LAB4_FEKFSLAM/PR_LAB4_FEKFSLAM', art: 'slam' },
  { title: 'Finding the unexpected', category: 'ai', label: 'Applied AI · Anomaly detection', description: 'Exploring industrial anomaly detection with the MILAN dataset and machine learning.', stack: ['TensorFlow', 'NumPy', 'Python'], repo: 'Industrial-Anomaly-Detection-Machine-Learning-Semester-Final-Project---Master-s-', art: 'anomaly' },
  { title: 'Smaller models. Shared knowledge.', category: 'ai', label: 'Medical imaging · Efficient learning', description: 'Transferring knowledge from a larger custom teacher model to a smaller student for cell disease classification.', stack: ['Knowledge distillation', 'Custom CNN'], repo: 'Cell-Disease-Classification-with-Knowledge-Distillation-Approach', art: 'network' },
  { title: 'Making sense of the road', category: 'vision', label: 'Computer vision · Object detection', description: 'Traffic sign and object detection using YOLOv8 and a Roboflow dataset.', stack: ['YOLOv8', 'Ultralytics', 'Roboflow'], repo: 'Traffic-sign-and-object-detection-using-YOLOv8/blob/main/traffic-yolov8_1_new.ipynb', art: 'traffic' },
];

const publications = [
  ['MICCAI / ISIC', '2026', 'Automated Skin Lesion Detection in Total Body Photography: A Multi-Architecture Benchmark', 'Medical image analysis · Multi-architecture benchmarking', 'https://papers.miccai.org/miccai-2026-sat/ISIC_016.html'],
  ['Heliyon', '2025', 'XLTLDisNet: A novel and lightweight approach to identify tomato leaf diseases with transparency', 'First author · Explainable AI · Plant disease identification', 'https://doi.org/10.1016/j.heliyon.2025.e42575'],
  ['AI in Agriculture', '2025', 'Deep learning-based classification, detection, and segmentation of tomato leaf diseases: A state-of-the-art review', 'First author · Computer vision · Review', 'https://doi.org/10.1016/j.aiia.2025.02.006'],
  ['BMC Medical Imaging', '2025', 'MSFE-GallNet-X: a multi-scale feature extraction-based CNN Model for gallbladder disease analysis with enhanced explainability', 'Medical imaging · Multi-scale features · Explainability', 'https://doi.org/10.1186/s12880-025-01902-y'],
  ['Artificial Intelligence Review', '2025', 'Advances in Alzheimer’s disease diagnosis with machine learning and deep learning techniques: a comprehensive review', 'Medical AI · Review', 'https://doi.org/10.1007/s10462-025-11476-4'],
  ['ICCIT', '2025', 'XEndoSIS: Explainable Endoscopic Surgical Tool Segmentation via Dual Attention Mechanism', 'Surgical tool segmentation · Dual attention', 'https://doi.org/10.1109/ICCIT68739.2025.11491783'],
  ['DASA', '2025', 'PruneFedAD: Federated Learning with Structured Pruning for Low-Resource Alzheimer’s Disease Detection', 'Federated learning · Model pruning', 'https://doi.org/10.1109/DASA68193.2025.11498926'],
  ['Journal article', '2025', 'From image classification to segmentation: a comprehensive empirical review', 'Computer vision · Empirical review', 'https://doi.org/10.1007/s42044-025-00242-y'],
  ['ICCIT', '2024', 'Explainable AI-Driven Vision Transformers for Assessing Fruit Freshness via Transfer Learning', 'First author · Vision transformers · Transfer learning', 'https://doi.org/10.1109/ICCIT64611.2024.11021956'],
  ['DASA', '2024', 'NeuroNet: An Attention-Driven Lightweight Deep Learning Model for Improved Brain Cancer Diagnosis', 'Medical imaging · Attention · Efficient models', 'https://doi.org/10.1109/DASA63652.2024.10836274'],
  ['ACM conference paper', '', 'Enhanced Classification of Anxiety, Depression, and Stress Levels: A Comparative Analysis of DASS21 Questionnaire Data Augmentation and Classification Algorithms', 'Data augmentation · Classification', 'https://doi.org/10.1145/3723178.3723236'],
  ['ICCIT', '2023', 'Anti-Fraud Mechanism Based Voting Machine With Three Stage Authentication Methods', 'Authentication · Embedded systems', 'https://doi.org/10.1109/ICCIT60459.2023.10441462']
];

// Original schematic illustrations, rather than representations of measured results.
function artwork(kind) {
  let shapes = '';
  let bg = '#dce6db';
  const line = '#597452', accent = '#c5ed84';
  if (kind === 'exploration' || kind === 'slam') {
    bg = kind === 'slam' ? '#e1e7ef' : '#23332c';
    const stroke = kind === 'slam' ? '#7189a0' : '#71866d';
    for (let x=30; x<400; x+=25) shapes += `<path d="M${x} 0v280M0 ${x}h400" stroke="${stroke}" opacity=".17"/>`;
    shapes += `<g fill="${kind === 'slam' ? '#c6d2df' : '#3d5141'}" stroke="${stroke}"><path d="M45 45h85v60H45zM235 35h110v50H235zM60 155h55v85H60zM230 150h110v60H230z"/></g><path d="M168 242V180Q168 160 185 150V110Q185 90 155 90V40" fill="none" stroke="${kind === 'slam' ? '#4b739d' : accent}" stroke-width="3" stroke-linecap="round"/>`;
    for(let i=0;i<6;i++) shapes+=`<ellipse cx="${155+i*4}" cy="${50+i*31}" rx="${12+i*3}" ry="${8+i*2}" fill="none" stroke="${stroke}" opacity=".7" transform="rotate(-30 ${155+i*4} ${50+i*31})"/>`;
    shapes += `<circle cx="168" cy="242" r="10" fill="${accent}"/><circle cx="155" cy="40" r="7" fill="none" stroke="${accent}" stroke-width="2"/>`;
  } else if (kind === 'reconstruction') {
    bg='#e4e4ed';
    shapes += '<g stroke="#77738e" fill="none" opacity=".7"><path d="m200 45 90 47v104l-90 49-90-49V92zM200 45v200M110 92l90 50 90-50M110 196l90-54 90 54"/><path d="m200 75 60 32v72l-60 32-60-32v-72zM140 107l60 35 60-35"/></g>';
    for(let i=0;i<160;i++){const a=i*2.4,r=30+(i%11)*7; shapes+=`<circle cx="${200+Math.cos(a)*r}" cy="${145+Math.sin(a)*r*.9}" r="${i%3===0?2:1.1}" fill="#726c9a" opacity=".7"/>`;}
    shapes+='<g fill="none" stroke="#9a96ae"><path d="m35 195 18-11 18 11v22l-18 10-18-10zM329 195l18-11 18 11v22l-18 10-18-10zM53 184l147-42 147 42" stroke-dasharray="4 5"/></g>';
  } else if(kind === 'cells') {
    bg='#ede0e4';
    for(let i=0;i<15;i++){const x=34+(i*89)%335,y=30+(i*67)%220,r=18+i%4*4;shapes+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#d6acb9" opacity=".65"/><circle cx="${x}" cy="${y}" r="${r*.62}" fill="#ead0d7"/><circle cx="${x}" cy="${y}" r="${r*.25}" fill="#c692a3" opacity=".4"/>`;}
    shapes+='<rect x="145" y="78" width="105" height="103" rx="4" fill="none" stroke="#876b95" stroke-width="2" stroke-dasharray="5 4"/><circle cx="195" cy="130" r="17" fill="#856197" opacity=".7"/><circle cx="202" cy="122" r="6" fill="#573971"/><path d="M250 181h40" stroke="#876b95"/>';
  } else if(kind === 'anomaly') {
    bg='#e1e6e1';
    for(let i=0;i<7;i++)for(let j=0;j<4;j++){const special=i===4&&j===2;shapes+=`<rect x="${37+i*48}" y="${40+j*52}" width="35" height="35" rx="8" fill="${special?'#c8a06e':'#b6c4b6'}"/><circle cx="${54+i*48}" cy="${57+j*52}" r="9" fill="none" stroke="${special?'#82563c':'#879c87'}"/>`;if(special)shapes+=`<rect x="${31+i*48}" y="${34+j*52}" width="47" height="47" rx="3" fill="none" stroke="#8e6241" stroke-width="1.5"/>`;}
  } else if(kind === 'network') {
    bg='#dde7ec';
    const nodes=[[55,65],[55,140],[55,215],[120,45],[120,105],[120,175],[120,235],[185,75],[185,140],[185,205],[290,105],[290,175],[350,140]];
    nodes.forEach((n,i)=>nodes.forEach((m,j)=>{if(m[0]-n[0]>0&&m[0]-n[0]<110)shapes+=`<path d="M${n} ${m}" stroke="#6b8da3" opacity=".25"/>`;}));
    nodes.forEach((n,i)=>{shapes+=`<circle cx="${n[0]}" cy="${n[1]}" r="${i<10?8:11}" fill="${i<10?'#809fb0':'#527d90'}"/>`;});
    shapes+='<path d="M227 60v160" stroke="#9aacb9" stroke-dasharray="4 5"/>';
  } else if(kind === 'lidar') {
    bg='#20322f';
    for(let i=0;i<200;i++) {
      const x=25+(i*73.7)%350, y=28+(i*47.3)%224;
      shapes+=`<circle cx="${x}" cy="${y}" r="${i%5===0?1.4:.8}" fill="#87b6a5" opacity="${.15+(i%4)*.1}"/>`;
    }
    [[92,72,60,33],[224,130,78,38],[120,202,53,28]].forEach(([x,y,w,h], index)=>{
      const color=['#c4ef79','#91d4e0','#e5c18a'][index];
      shapes+=`<g transform="rotate(-18 ${x} ${y})"><path d="M${x} ${y}h${w}v${h}h-${w}zM${x} ${y}l10-17h${w}v${h}l-10 17M${x+w} ${y}l10-17M${x} ${y+h}l10-17h${w}" fill="none" stroke="${color}" stroke-width="1.2"/>`;
      for(let j=0;j<40;j++)shapes+=`<circle cx="${x+4+(j*13.7)%(w-8)}" cy="${y+3+(j*7.3)%(h-6)}" r="1.3" fill="${color}" opacity=".8"/>`;
      shapes+='</g>';
    });
    shapes+='<path d="m200 241-7 16h14z" fill="#d8e9dd"/><circle cx="200" cy="249" r="28" stroke="#85ad9d" fill="none" opacity=".35"/>';
  } else if(kind === 'lanes') {
    bg='#dce7e6';
    shapes+='<path d="M0 110Q95 85 200 105T400 100V280H0z" fill="#b9cbbb"/><path d="M175 94Q155 165 65 280H335Q235 165 215 94z" fill="#778b8c"/><path d="M184 112Q169 182 113 265H288Q230 182 208 112z" fill="#c4ef79" opacity=".22"/><path d="M184 112Q169 182 113 265" fill="none" stroke="#ecd78c" stroke-width="3"/><path d="M208 112Q230 182 288 265" fill="none" stroke="#a0dee0" stroke-width="3"/><path d="M196 112Q200 182 200 265" fill="none" stroke="#f6f7f9" stroke-width="2" stroke-dasharray="9 8"/><path d="M91 244h35m-18-17v34M273 244h35m-18-17v34" stroke="#c4ef79" fill="none"/><rect x="28" y="30" width="118" height="41" rx="3" fill="#263c35"/><path d="M40 44h72M40 55h92" stroke="#c4ef79" opacity=".7"/><path d="M196 244h19" stroke="#f6f7f9" stroke-width="2"/><circle cx="215" cy="244" r="4" fill="#f6f7f9"/>';
  } else if(kind === 'traffic') {
    bg='#dbe5e8';
    shapes+='<path d="m145 80-90 200h290L255 80z" fill="#a4afb4"/><path d="M200 100v180" stroke="#eaf0e9" stroke-width="3" stroke-dasharray="18 18"/><rect x="242" y="132" width="64" height="59" fill="none" stroke="#5e8357" stroke-width="2"/><path d="m252 169 8-23h28l9 23v15h-45z" fill="#6b8393"/><circle cx="261" cy="183" r="5" fill="#405463"/><circle cx="289" cy="183" r="5" fill="#405463"/><path d="M90 66v103" stroke="#728177" stroke-width="3"/><path d="m90 35 23 39H67z" fill="#e6c5ad" stroke="#a46f58" stroke-width="3"/><rect x="61" y="27" width="58" height="55" fill="none" stroke="#5e8357"/>';
  } else if(kind === 'robot') {
    bg='#e5e4db';
    shapes+='<g fill="none" stroke="#9eac89" stroke-dasharray="4 6"><ellipse cx="200" cy="110" rx="145" ry="75"/><ellipse cx="200" cy="110" rx="110" ry="52"/></g><g fill="#4d5c4b"><rect x="118" y="125" width="25" height="77" rx="9"/><rect x="257" y="125" width="25" height="77" rx="9"/></g><path d="M142 108h115v100H142z" fill="#9aac82" stroke="#738663"/><rect x="168" y="122" width="65" height="45" rx="4" fill="#4a6d62"/><circle cx="180" cy="140" r="8" fill="#ced7c2"/><circle cx="220" cy="140" r="8" fill="#ced7c2"/><path d="M181 185h38M200 108V85" stroke="#536449" stroke-width="3"/><circle cx="200" cy="82" r="6" fill="#a1b573"/>';
  } else {
    bg='#e0e6e0';
    shapes+='<g stroke="#8ca181" fill="none" stroke-width="2"><path d="M45 70h90v60h40M45 210h90v-60h40M225 140h65V70h65M290 140v70h65"/><path d="M135 100H80v70h55"/></g><rect x="168" y="105" width="65" height="70" rx="3" fill="#4a6353"/><g stroke="#b1c99b" stroke-width="3"><path d="M180 95v10m15-10v10m15-10v10m15-10v10m-45 70v10m15-10v10m15-10v10m15-10v10"/></g><g fill="#a4b68f"><circle cx="45" cy="70" r="8"/><circle cx="45" cy="210" r="8"/><circle cx="355" cy="70" r="8"/><circle cx="355" cy="210" r="8"/></g>';
  }
  return `<svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="280" fill="${bg}"/>${shapes}<path d="M16 28V16h12M372 16h12v12M16 252v12h12M372 264h12v-12" stroke="${line}" opacity=".4" fill="none"/></svg>`;
}

const projectContainer = document.querySelector('#projects');
projects.forEach(project => {
  const article = document.createElement('article');
  article.className = 'project';
  article.dataset.category = project.category;
  const url = project.url || github + project.repo;
  article.innerHTML = `<a class="project-image" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Explore ${project.title}">${artwork(project.art)}<span class="project-open" aria-hidden="true">+</span></a><p class="project-category">${project.label}</p><h3><a href="${url}" target="_blank" rel="noopener noreferrer">${project.title}</a></h3><p class="project-description">${project.description}</p><div class="project-stack">${project.stack.map(s=>`<span>${s}</span>`).join('')}</div>`;
  projectContainer.append(article);
});

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(filter => {
    filter.classList.toggle('active', filter === button);
    filter.setAttribute('aria-pressed', String(filter === button));
  });
  document.querySelectorAll('.project').forEach(project => {
    project.hidden = button.dataset.filter !== 'all' && project.dataset.category !== button.dataset.filter;
  });
}));

publications.forEach((paper, index) => {
  const row = document.createElement('article');
  row.className = 'publication';
  row.innerHTML = `<div class="publication-meta"><span>${paper[0]}</span>${paper[1]}</div><div><h4><a href="${paper[4]}" target="_blank" rel="noopener noreferrer">${paper[2]}</a></h4><p>${paper[3]}</p></div><span class="publication-symbol" aria-hidden="true">+</span>`;
  document.querySelector(index < 4 ? '#publications' : '#more-publications').append(row);
});

document.querySelector('#publication-toggle').addEventListener('click', event => {
  const button = event.currentTarget;
  const expanded = button.getAttribute('aria-expanded') === 'true';
  document.querySelector('#more-publications').hidden = expanded;
  button.setAttribute('aria-expanded', String(!expanded));
  button.innerHTML = expanded ? 'Show all 12 publications <span aria-hidden="true">+</span>' : 'Show selected publications <span aria-hidden="true">−</span>';
});

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu(){navigation.classList.remove('is-open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open navigation');}
menuToggle.addEventListener('click', () => {
  const open = navigation.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&navigation.classList.contains('is-open')){closeMenu();menuToggle.focus();}});

document.querySelector('#copy-email').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText('aritra.das.41986@gmail.com');
    status.textContent = 'Email address copied.';
  } catch {
    status.textContent = 'Email: aritra.das.41986@gmail.com';
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
