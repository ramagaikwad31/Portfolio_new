// app.js - render portfolio from localStorage (key: portfolioData)
(function(){
  const defaultData = {
    name: 'Rama Gaikwad',
    summary: "Recently completed BCS and currently pursuing MSc in Computer Science. I'm a web developer and coder passionate about building interactive, accessible web experiences.",
    skills: ['Web Developer','Coder','HTML','CSS','JavaScript','Tailwind CSS'],
    image: '',
    projects: [
      { title: 'Trip Planning Website', desc: 'Interactive trip planner with animations, responsive design and an admin panel for local edits.', tech: ['HTML','CSS','JavaScript','Tailwind'], link: '#' },
      { title: 'Personal Portfolio', desc: 'This portfolio demo: dark theme, admin panel, responsive layout and subtle animations. Built as a static, easy-to-deploy site.', tech: ['Design','JavaScript'], link: '#' },
      { title: 'ToDo & Tasks App', desc: 'Lightweight tasks app with local persistence and filters for productivity.', tech: ['JavaScript','LocalStorage'], link: '#' },
      { title: 'Weather Dashboard', desc: 'Fetches weather data using an external API and displays a responsive forecast UI.', tech: ['JavaScript','API'], link: '#' },
      { title: 'Chat UI (Prototype)', desc: 'A UI prototype demonstrating real-time message layout and UX patterns.', tech: ['HTML','CSS','JavaScript'], link: '#' }
    ]
  };

  function loadData(){
    try {
      const raw = localStorage.getItem('portfolioData');
      if(!raw) return defaultData;
      return JSON.parse(raw);
    } catch(e){
      console.error('Error reading portfolioData', e);
      return defaultData;
    }
  }

  function render(){
    const data = loadData();
    document.getElementById('hero-name').textContent = data.name || defaultData.name;
    document.getElementById('hero-summary').textContent = data.summary || defaultData.summary;

    // profile image
    const imgEl = document.getElementById('profile-image');
    if(data.image){ imgEl.src = data.image; }
    else { imgEl.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(defaultAvatarSvg(data.name)); }

    // skills
    const skillsContainer = document.getElementById('skills-container');
    skillsContainer.innerHTML = '';
    (data.skills || []).forEach((s,i) => {
      const span = document.createElement('span');
      span.className = 'skill-badge inline-block px-3 py-1 rounded-full bg-white/60 backdrop-blur text-sm font-medium text-slate-800 border border-slate-100';
      span.style.animation = `fadeInUp 420ms ${i*60}ms both`;
      span.textContent = s;
      skillsContainer.appendChild(span);
    });

    document.getElementById('footer-year').textContent = new Date().getFullYear();
    renderProjects(data.projects || []);
  }

  function renderProjects(projects){
    const container = document.getElementById('projects-container');
    if(!container) return;
    container.innerHTML = '';
    if(!projects.length){
      container.innerHTML = '<div class="text-slate-400">No projects yet. Use the admin panel to add projects.</div>';
      return;
    }

    projects.forEach((p,i)=>{
      const card = document.createElement('article');
      card.className = 'p-6 rounded-2xl card-glass border border-slate-800 shadow-lg';
      card.innerHTML = `
        <h4 class="text-xl font-semibold">${escapeHtml(p.title)}</h4>
        <p class="mt-3 text-slate-300">${escapeHtml(p.desc)}</p>
        <div class="mt-4 flex gap-2 flex-wrap">
          ${ (p.tech||[]).map(t=>`<span class="px-3 py-1 rounded-full bg-slate-700 text-slate-200 text-sm">${escapeHtml(t)}</span>`).join('') }
        </div>
        <div class="mt-4">
          ${ p.link ? `<a class="text-cyan-300 hover:underline" href="${escapeAttr(p.link)}" target="_blank">View project</a>` : '' }
        </div>
      `;
      container.appendChild(card);
    });
  }

  function escapeHtml(s){ if(!s) return ''; return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function escapeAttr(s){ if(!s) return ''; return String(s).replace(/"/g,'&quot;'); }

  function defaultAvatarSvg(name){
    const initials = (name||'Rama Gaikwad').split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
    return `<?xml version='1.0' encoding='UTF-8'?>\n<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><defs><linearGradient id='g' x1='0' x2='1'><stop offset='0' stop-color='%236366f1'/><stop offset='1' stop-color='%2300b4d8'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23g)'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='96' fill='white'>${initials}</text></svg>`;
  }

  // initial render
  render();

  // watch for changes in other tabs
  window.addEventListener('storage', (e)=>{ if(e.key==='portfolioData') render(); });
})();
