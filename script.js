let currentTemplate = 'modern';
let zoomValue = 90;
let photoDataURL = null;
let eduCount = 0, expCount = 0, certCount = 0, projCount = 0;
 
// -------- INIT --------
window.onload = () => {
  addEducation();
  addExperience();
  prefillDemo();
};
 
function prefillDemo() {
  // Pre-fill some demo data so preview shows immediately
  document.getElementById('fullName').value = 'Rahul Sharma';
  document.getElementById('jobTitle').value = 'Full Stack Developer';
  document.getElementById('email').value = 'rahul.sharma@email.com';
  document.getElementById('phone').value = '+91 98765 43210';
  document.getElementById('location').value = 'New Delhi, India';
  document.getElementById('linkedin').value = 'linkedin.com/in/rahul';
  document.getElementById('github').value = 'github.com/rahul-dev';
  document.getElementById('summary').value = 'Passionate Full Stack Developer with expertise in building scalable web applications. Completed IBM internship with hands-on experience in cloud technologies and modern development practices.';
  document.getElementById('techSkills').value = 'JavaScript, React, Node.js, Python, SQL, MongoDB';
  document.getElementById('softSkills').value = 'Leadership, Communication, Problem Solving, Teamwork';
  document.getElementById('languages').value = 'Hindi (Native), English (Fluent)';
  document.getElementById('tools').value = 'Git, Docker, AWS, VS Code, Postman';
  document.getElementById('hobbies').value = 'Open Source Contribution, Reading, Competitive Coding';
  document.getElementById('declaration').value = 'I hereby declare that the information provided above is true and correct to the best of my knowledge and belief.';
  updatePreview();
}
 
// -------- TABS --------
function showTab(id, btn) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + id).classList.add('active');
  btn.classList.add('active');
}
 
// -------- TEMPLATE --------
function switchTemplate(tpl, btn) {
  currentTemplate = tpl;
  document.querySelectorAll('.tpl-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  updatePreview();
}
 
// -------- ZOOM --------
function zoomIn() {
  if (zoomValue < 130) { zoomValue += 10; applyZoom(); }
}
function zoomOut() {
  if (zoomValue > 50) { zoomValue -= 10; applyZoom(); }
}
function applyZoom() {
  document.getElementById('resumeWrapper').style.transform = `scale(${zoomValue / 100})`;
  document.getElementById('zoomLevel').textContent = zoomValue + '%';
}
 
// -------- PHOTO --------
function handlePhoto(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    photoDataURL = e.target.result;
    const preview = document.getElementById('photoPreview');
    const placeholder = document.getElementById('photoPlaceholder');
    preview.src = photoDataURL;
    preview.style.display = 'block';
    placeholder.style.display = 'none';
    updatePreview();
  };
  reader.readAsDataURL(file);
}
 
// -------- DYNAMIC ENTRIES --------
 
function addEducation() {
  eduCount++;
  const id = 'edu-' + eduCount;
  const div = document.createElement('div');
  div.className = 'entry-card';
  div.id = id;
  div.innerHTML = `
    <button class="remove-btn" onclick="removeEntry('${id}')">×</button>
    <div class="form-grid">
      <div class="form-group full">
        <label>Degree / Course</label>
        <input type="text" placeholder="e.g. B.Tech in Computer Science" oninput="updatePreview()" data-field="edu-degree-${eduCount}"/>
      </div>
      <div class="form-group">
        <label>University / School</label>
        <input type="text" placeholder="Delhi University" oninput="updatePreview()" data-field="edu-school-${eduCount}"/>
      </div>
      <div class="form-group">
        <label>Grade / CGPA</label>
        <input type="text" placeholder="8.5/10 or 85%" oninput="updatePreview()" data-field="edu-grade-${eduCount}"/>
      </div>
      <div class="form-group">
        <label>Start Year</label>
        <input type="text" placeholder="2020" oninput="updatePreview()" data-field="edu-start-${eduCount}"/>
      </div>
      <div class="form-group">
        <label>End Year</label>
        <input type="text" placeholder="2024" oninput="updatePreview()" data-field="edu-end-${eduCount}"/>
      </div>
    </div>
  `;
  document.getElementById('educationList').appendChild(div);
}
 
function addExperience() {
  expCount++;
  const id = 'exp-' + expCount;
  const div = document.createElement('div');
  div.className = 'entry-card';
  div.id = id;
  div.innerHTML = `
    <button class="remove-btn" onclick="removeEntry('${id}')">×</button>
    <div class="form-grid">
      <div class="form-group">
        <label>Job Title</label>
        <input type="text" placeholder="Software Engineer Intern" oninput="updatePreview()" data-field="exp-title-${expCount}"/>
      </div>
      <div class="form-group">
        <label>Company Name</label>
        <input type="text" placeholder="IBM India" oninput="updatePreview()" data-field="exp-company-${expCount}"/>
      </div>
      <div class="form-group">
        <label>Start Date</label>
        <input type="text" placeholder="Jan 2024" oninput="updatePreview()" data-field="exp-start-${expCount}"/>
      </div>
      <div class="form-group">
        <label>End Date</label>
        <input type="text" placeholder="Jun 2024 / Present" oninput="updatePreview()" data-field="exp-end-${expCount}"/>
      </div>
      <div class="form-group full">
        <label>Description (use • for bullet points)</label>
        <textarea rows="3" placeholder="• Developed REST APIs using Node.js&#10;• Reduced page load time by 40%&#10;• Collaborated with cross-functional teams" oninput="updatePreview()" data-field="exp-desc-${expCount}"></textarea>
      </div>
    </div>
  `;
  document.getElementById('experienceList').appendChild(div);
}
 
function addCert() {
  certCount++;
  const id = 'cert-' + certCount;
  const div = document.createElement('div');
  div.className = 'entry-card';
  div.id = id;
  div.innerHTML = `
    <button class="remove-btn" onclick="removeEntry('${id}')">×</button>
    <div class="form-grid">
      <div class="form-group">
        <label>Certification Name</label>
        <input type="text" placeholder="AWS Cloud Practitioner" oninput="updatePreview()" data-field="cert-name-${certCount}"/>
      </div>
      <div class="form-group">
        <label>Issuing Organization</label>
        <input type="text" placeholder="Amazon Web Services" oninput="updatePreview()" data-field="cert-org-${certCount}"/>
      </div>
      <div class="form-group">
        <label>Year</label>
        <input type="text" placeholder="2024" oninput="updatePreview()" data-field="cert-year-${certCount}"/>
      </div>
    </div>
  `;
  document.getElementById('certList').appendChild(div);
}
 
function addProject() {
  projCount++;
  const id = 'proj-' + projCount;
  const div = document.createElement('div');
  div.className = 'entry-card';
  div.id = id;
  div.innerHTML = `
    <button class="remove-btn" onclick="removeEntry('${id}')">×</button>
    <div class="form-grid">
      <div class="form-group">
        <label>Project Name</label>
        <input type="text" placeholder="Resume Builder" oninput="updatePreview()" data-field="proj-name-${projCount}"/>
      </div>
      <div class="form-group">
        <label>Tech Stack</label>
        <input type="text" placeholder="HTML, CSS, JavaScript" oninput="updatePreview()" data-field="proj-tech-${projCount}"/>
      </div>
      <div class="form-group full">
        <label>Description</label>
        <textarea rows="2" placeholder="Brief description of the project..." oninput="updatePreview()" data-field="proj-desc-${projCount}"></textarea>
      </div>
      <div class="form-group">
        <label>Live Link</label>
        <input type="text" placeholder="https://myproject.com" oninput="updatePreview()" data-field="proj-link-${projCount}"/>
      </div>
    </div>
  `;
  document.getElementById('projectList').appendChild(div);
}
 
function removeEntry(id) {
  const el = document.getElementById(id);
  if (el) { el.remove(); updatePreview(); }
}
 
// -------- COLLECT DATA --------
function collectData() {
  const get = id => (document.getElementById(id) || {}).value || '';
 
  // Education
  const educations = [];
  document.querySelectorAll('[id^="edu-"]').forEach(card => {
    const idx = card.id.split('-')[1];
    const degree = (card.querySelector(`[data-field="edu-degree-${idx}"]`) || {}).value || '';
    const school = (card.querySelector(`[data-field="edu-school-${idx}"]`) || {}).value || '';
    const grade = (card.querySelector(`[data-field="edu-grade-${idx}"]`) || {}).value || '';
    const start = (card.querySelector(`[data-field="edu-start-${idx}"]`) || {}).value || '';
    const end = (card.querySelector(`[data-field="edu-end-${idx}"]`) || {}).value || '';
    if (degree || school) educations.push({ degree, school, grade, start, end });
  });
 
  // Experience
  const experiences = [];
  document.querySelectorAll('[id^="exp-"]').forEach(card => {
    const idx = card.id.split('-')[1];
    const title = (card.querySelector(`[data-field="exp-title-${idx}"]`) || {}).value || '';
    const company = (card.querySelector(`[data-field="exp-company-${idx}"]`) || {}).value || '';
    const start = (card.querySelector(`[data-field="exp-start-${idx}"]`) || {}).value || '';
    const end = (card.querySelector(`[data-field="exp-end-${idx}"]`) || {}).value || '';
    const desc = (card.querySelector(`[data-field="exp-desc-${idx}"]`) || {}).value || '';
    if (title || company) experiences.push({ title, company, start, end, desc });
  });
 
  // Certs
  const certs = [];
  document.querySelectorAll('[id^="cert-"]').forEach(card => {
    const idx = card.id.split('-')[1];
    const name = (card.querySelector(`[data-field="cert-name-${idx}"]`) || {}).value || '';
    const org = (card.querySelector(`[data-field="cert-org-${idx}"]`) || {}).value || '';
    const year = (card.querySelector(`[data-field="cert-year-${idx}"]`) || {}).value || '';
    if (name) certs.push({ name, org, year });
  });
 
  // Projects
  const projects = [];
  document.querySelectorAll('[id^="proj-"]').forEach(card => {
    const idx = card.id.split('-')[1];
    const name = (card.querySelector(`[data-field="proj-name-${idx}"]`) || {}).value || '';
    const tech = (card.querySelector(`[data-field="proj-tech-${idx}"]`) || {}).value || '';
    const desc = (card.querySelector(`[data-field="proj-desc-${idx}"]`) || {}).value || '';
    const link = (card.querySelector(`[data-field="proj-link-${idx}"]`) || {}).value || '';
    if (name) projects.push({ name, tech, desc, link });
  });
 
  return {
    fullName: get('fullName'),
    jobTitle: get('jobTitle'),
    email: get('email'),
    phone: get('phone'),
    location: get('location'),
    linkedin: get('linkedin'),
    github: get('github'),
    website: get('website'),
    summary: get('summary'),
    techSkills: get('techSkills'),
    softSkills: get('softSkills'),
    languages: get('languages'),
    tools: get('tools'),
    achievements: get('achievements'),
    hobbies: get('hobbies'),
    declaration: get('declaration'),
    photo: photoDataURL,
    educations, experiences, certs, projects
  };
}
 
// -------- RENDER HELPERS --------
function renderSkillTags(str, cls) {
  if (!str) return '';
  return str.split(',').filter(s => s.trim()).map(s =>
    `<span class="${cls}">${s.trim()}</span>`
  ).join('');
}
 
function renderDesc(text) {
  if (!text) return '';
  return text.split('\n').filter(l => l.trim()).map(l =>
    `<p style="margin:2px 0;font-size:12px;color:#555;">${l.trim()}</p>`
  ).join('');
}
 
function contactItem(icon, val) {
  if (!val) return '';
  return `<span>${icon} ${val}</span>`;
}
 
// -------- BUILD RESUME HTML --------
function buildResumeHTML(d, tpl) {
  const photoHTML = d.photo
    ? `<img src="${d.photo}" class="resume-photo" alt="Profile Photo"/>`
    : '';
 
  const contactsHTML = [
    contactItem('✉', d.email),
    contactItem('📞', d.phone),
    contactItem('📍', d.location),
    contactItem('🔗', d.linkedin),
    contactItem('💻', d.github),
    contactItem('🌐', d.website),
  ].filter(Boolean).join('');
 
  const eduHTML = d.educations.map(e => `
    <div style="margin-bottom:10px;">
      <div class="entry-title">${e.degree}</div>
      <div class="entry-sub">${e.school}${e.grade ? ' · ' + e.grade : ''}</div>
      ${(e.start || e.end) ? `<div class="entry-date">${e.start}${e.end ? ' – ' + e.end : ''}</div>` : ''}
    </div>
  `).join('');
 
  const expHTML = d.experiences.map(e => `
    <div style="margin-bottom:14px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;">
        <div>
          <div class="entry-title">${e.title}</div>
          <div class="entry-sub">${e.company}</div>
        </div>
        ${(e.start || e.end) ? `<div class="entry-date">${e.start}${e.end ? ' – ' + e.end : ''}</div>` : ''}
      </div>
      <div class="entry-desc">${renderDesc(e.desc)}</div>
    </div>
  `).join('');
 
  const projHTML = d.projects.map(p => `
    <div style="margin-bottom:12px;">
      <div class="entry-title">${p.name} ${p.link ? `<a href="${p.link}" style="font-size:11px;color:#6c63ff;">[Link]</a>` : ''}</div>
      ${p.tech ? `<div class="entry-sub">${p.tech}</div>` : ''}
      ${p.desc ? `<div class="entry-desc">${p.desc}</div>` : ''}
    </div>
  `).join('');
 
  const certHTML = d.certs.map(c => `
    <div style="margin-bottom:8px;">
      <div class="entry-title">${c.name}</div>
      <div class="entry-sub">${c.org}${c.year ? ' · ' + c.year : ''}</div>
    </div>
  `).join('');
 
  const achHTML = d.achievements ? `<div class="entry-desc">${renderDesc(d.achievements)}</div>` : '';
 
  // ----- MODERN TEMPLATE -----
  if (tpl === 'modern') {
    return `
    <div class="resume template-modern">
      <div class="resume-header">
        <div>
          <div class="header-name">${d.fullName || 'Your Name'}</div>
          <div class="header-title">${d.jobTitle || 'Your Title'}</div>
          <div class="header-contacts">${contactsHTML}</div>
        </div>
        ${photoHTML}
      </div>
      <div class="resume-body">
        <div class="resume-main">
          ${d.summary ? `<div class="section"><div class="section-title">About Me</div><p class="entry-desc">${d.summary}</p></div>` : ''}
          ${d.experiences.length ? `<div class="section"><div class="section-title">Work Experience</div>${expHTML}</div>` : ''}
          ${d.projects.length ? `<div class="section"><div class="section-title">Projects</div>${projHTML}</div>` : ''}
          ${d.educations.length ? `<div class="section"><div class="section-title">Education</div>${eduHTML}</div>` : ''}
          ${d.achievements ? `<div class="section"><div class="section-title">Achievements</div>${achHTML}</div>` : ''}
          ${d.declaration ? `<div class="section"><div class="section-title">Declaration</div><p class="entry-desc">${d.declaration}</p></div>` : ''}
        </div>
        <div class="resume-sidebar">
          ${d.techSkills ? `<div class="section"><div class="section-title">Tech Skills</div>${renderSkillTags(d.techSkills, 'skill-tag')}</div>` : ''}
          ${d.softSkills ? `<div class="section"><div class="section-title">Soft Skills</div>${renderSkillTags(d.softSkills, 'skill-tag')}</div>` : ''}
          ${d.tools ? `<div class="section"><div class="section-title">Tools</div>${renderSkillTags(d.tools, 'skill-tag')}</div>` : ''}
          ${d.languages ? `<div class="section"><div class="section-title">Languages</div>${renderSkillTags(d.languages, 'skill-tag')}</div>` : ''}
          ${d.certs.length ? `<div class="section"><div class="section-title">Certifications</div>${certHTML}</div>` : ''}
          ${d.hobbies ? `<div class="section"><div class="section-title">Interests</div><p class="entry-desc">${d.hobbies}</p></div>` : ''}
        </div>
      </div>
    </div>`;
  }
 
  // ----- CLASSIC TEMPLATE -----
  if (tpl === 'classic') {
    return `
    <div class="resume template-classic">
      <div class="resume-header">
        ${photoHTML}
        <div class="header-name">${d.fullName || 'Your Name'}</div>
        <div class="header-title">${d.jobTitle || ''}</div>
        <div class="header-contacts">${contactsHTML}</div>
      </div>
      <div class="resume-body">
        ${d.summary ? `<div class="section"><div class="section-title">Profile</div><p class="entry-desc">${d.summary}</p></div>` : ''}
        ${d.educations.length ? `<div class="section"><div class="section-title">Education</div>${eduHTML}</div>` : ''}
        ${d.experiences.length ? `<div class="section"><div class="section-title">Experience</div>${expHTML}</div>` : ''}
        ${d.projects.length ? `<div class="section"><div class="section-title">Projects</div>${projHTML}</div>` : ''}
        <div class="section"><div class="section-title">Skills</div>
          ${d.techSkills ? `<div style="margin-bottom:8px;"><strong>Technical:</strong> ${renderSkillTags(d.techSkills, 'skill-tag')}</div>` : ''}
          ${d.softSkills ? `<div style="margin-bottom:8px;"><strong>Soft Skills:</strong> ${renderSkillTags(d.softSkills, 'skill-tag')}</div>` : ''}
          ${d.tools ? `<div><strong>Tools:</strong> ${renderSkillTags(d.tools, 'skill-tag')}</div>` : ''}
        </div>
        ${d.certs.length ? `<div class="section"><div class="section-title">Certifications</div>${certHTML}</div>` : ''}
        ${d.achievements ? `<div class="section"><div class="section-title">Achievements</div>${achHTML}</div>` : ''}
        ${d.languages ? `<div class="section"><div class="section-title">Languages</div><p class="entry-desc">${d.languages}</p></div>` : ''}
        ${d.hobbies ? `<div class="section"><div class="section-title">Hobbies</div><p class="entry-desc">${d.hobbies}</p></div>` : ''}
        ${d.declaration ? `<div class="section"><div class="section-title">Declaration</div><p class="entry-desc">${d.declaration}</p></div>` : ''}
      </div>
    </div>`;
  }
 
  // ----- MINIMAL TEMPLATE -----
  if (tpl === 'minimal') {
    const nameParts = (d.fullName || 'Your Name').split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ');
    return `
    <div class="resume template-minimal">
      <div class="resume-header">
        ${photoHTML}
        <div>
          <div class="header-name">${firstName} <strong>${lastName}</strong></div>
          <div class="header-title">${d.jobTitle || ''}</div>
          <div class="header-contacts">${contactsHTML}</div>
        </div>
      </div>
      <div class="resume-body">
        <div class="resume-main" style="padding-right:32px;">
          ${d.summary ? `<div class="section"><div class="section-title">Summary</div><p class="entry-desc">${d.summary}</p></div>` : ''}
          ${d.experiences.length ? `<div class="section"><div class="section-title">Experience</div>${expHTML}</div>` : ''}
          ${d.projects.length ? `<div class="section"><div class="section-title">Projects</div>${projHTML}</div>` : ''}
          ${d.achievements ? `<div class="section"><div class="section-title">Achievements</div>${achHTML}</div>` : ''}
          ${d.declaration ? `<div class="section"><div class="section-title">Declaration</div><p class="entry-desc">${d.declaration}</p></div>` : ''}
        </div>
        <div class="resume-sidebar-min" style="border-left:1px solid #eee;padding-left:20px;">
          ${d.educations.length ? `<div class="section"><div class="section-title">Education</div>${eduHTML}</div>` : ''}
          ${d.techSkills ? `<div class="section"><div class="section-title">Skills</div>${renderSkillTags(d.techSkills, 'skill-tag')}</div>` : ''}
          ${d.tools ? `<div class="section"><div class="section-title">Tools</div>${renderSkillTags(d.tools, 'skill-tag')}</div>` : ''}
          ${d.certs.length ? `<div class="section"><div class="section-title">Certifications</div>${certHTML}</div>` : ''}
          ${d.languages ? `<div class="section"><div class="section-title">Languages</div><p class="entry-desc" style="font-size:12px;">${d.languages}</p></div>` : ''}
          ${d.hobbies ? `<div class="section"><div class="section-title">Interests</div><p class="entry-desc" style="font-size:12px;">${d.hobbies}</p></div>` : ''}
        </div>
      </div>
    </div>`;
  }
 
  // ----- BOLD TEMPLATE -----
  if (tpl === 'bold') {
    return `
    <div class="resume template-bold">
      <div class="resume-header">
        <div class="header-photo-col">
          ${photoHTML || '<div style="width:110px;height:110px;border-radius:12px;background:rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;font-size:40px;">👤</div>'}
        </div>
        <div class="header-info">
          <div class="header-name">${d.fullName || 'Your Name'}</div>
          <div class="header-title">${d.jobTitle || 'Your Title'}</div>
          <div class="header-contacts">${contactsHTML}</div>
        </div>
      </div>
      <div class="resume-body">
        <div class="resume-sidebar">
          ${d.techSkills ? `<div class="section"><div class="section-title">Skills</div>${renderSkillTags(d.techSkills, 'skill-tag')}</div>` : ''}
          ${d.softSkills ? `<div class="section"><div class="section-title">Soft Skills</div>${renderSkillTags(d.softSkills, 'skill-tag')}</div>` : ''}
          ${d.tools ? `<div class="section"><div class="section-title">Tools</div>${renderSkillTags(d.tools, 'skill-tag')}</div>` : ''}
          ${d.languages ? `<div class="section"><div class="section-title">Languages</div><p style="font-size:12px;color:rgba(255,255,255,0.75);">${d.languages}</p></div>` : ''}
          ${d.certs.length ? `<div class="section"><div class="section-title">Certifications</div>${certHTML}</div>` : ''}
          ${d.hobbies ? `<div class="section"><div class="section-title">Interests</div><p style="font-size:12px;color:rgba(255,255,255,0.75);">${d.hobbies}</p></div>` : ''}
        </div>
        <div class="resume-main">
          ${d.summary ? `<div class="section"><div class="section-title">About</div><p class="entry-desc">${d.summary}</p></div>` : ''}
          ${d.experiences.length ? `<div class="section"><div class="section-title">Experience</div>${expHTML}</div>` : ''}
          ${d.educations.length ? `<div class="section"><div class="section-title">Education</div>${eduHTML}</div>` : ''}
          ${d.projects.length ? `<div class="section"><div class="section-title">Projects</div>${projHTML}</div>` : ''}
          ${d.achievements ? `<div class="section"><div class="section-title">Achievements</div>${achHTML}</div>` : ''}
          ${d.declaration ? `<div class="section"><div class="section-title">Declaration</div><p class="entry-desc">${d.declaration}</p></div>` : ''}
        </div>
      </div>
    </div>`;
  }
}
 
// -------- UPDATE PREVIEW --------
function updatePreview() {
  const d = collectData();
  const html = buildResumeHTML(d, currentTemplate);
  document.getElementById('resumePreview').outerHTML = `<div id="resumePreview">${html}</div>`;
}
 
// -------- RESET --------
function resetForm() {
  if (!confirm('Reset all fields? This cannot be undone.')) return;
  document.querySelectorAll('input, textarea').forEach(el => { el.value = ''; });
  photoDataURL = null;
  document.getElementById('photoPreview').src = '';
  document.getElementById('photoPreview').style.display = 'none';
  document.getElementById('photoPlaceholder').style.display = 'flex';
  document.getElementById('educationList').innerHTML = '';
  document.getElementById('experienceList').innerHTML = '';
  document.getElementById('certList').innerHTML = '';
  document.getElementById('projectList').innerHTML = '';
  eduCount = 0; expCount = 0; certCount = 0; projCount = 0;
  addEducation();
  addExperience();
  updatePreview();
}
 
// -------- DOWNLOAD PDF --------
function downloadPDF() {
  // Get current resume HTML
  const d = collectData();
  const resumeHTML = buildResumeHTML(d, currentTemplate);
  const name = d.fullName || 'Resume';
 
  // Open print window with only the resume
  const win = window.open('', '_blank');
  win.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8"/>
      <title>${name} - Resume</title>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet"/>
      <link rel="stylesheet" href="style.css"/>
      <style>
        body { margin: 0; padding: 0; background: white; }
        .resume { box-shadow: none !important; }
        @page { margin: 0; size: A4; }
        @media print {
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      </style>
    </head>
    <body>
      ${resumeHTML}
      <script>
        window.onload = function() {
          setTimeout(function() {
            window.print();
            window.close();
          }, 800);
        };
      <\/script>
    </body>
    </html>
  `);
  win.document.close();
}
 
// -------- KEYBOARD SHORTCUT: Ctrl+P = Download PDF --------
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
    e.preventDefault();
    downloadPDF();
  }
});
 
// Initial render
updatePreview();