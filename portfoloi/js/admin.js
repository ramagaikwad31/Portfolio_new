// admin.js - simple client-side admin to edit profile stored in localStorage
(function(){
  const nameField = document.getElementById('field-name');
  const summaryField = document.getElementById('field-summary');
  const skillsField = document.getElementById('field-skills');
  const imageField = document.getElementById('field-image');
  const imgPreview = document.getElementById('img-preview');
  const saveBtn = document.getElementById('save-btn');
  const resetBtn = document.getElementById('reset-btn');

  const defaultData = {
    name: 'Rama Gaikwad',
    summary: "Recently completed BCS and currently pursuing MSc in Computer Science. I'm a web developer and coder.",
    skills: ['Web Developer','Coder','HTML','CSS','JavaScript','Tailwind CSS'],
    image: ''
  };

  function load(){
    try{ const raw = localStorage.getItem('portfolioData'); if(!raw) return defaultData; const d = JSON.parse(raw); return Object.assign({}, defaultData, d); } catch(e){ return defaultData; }
  }

  function show(data){
    nameField.value = data.name || '';
    summaryField.value = data.summary || '';
    skillsField.value = (data.skills || []).join(', ');
    imgPreview.innerHTML = '';
    if(data.image){
      const img = document.createElement('img'); img.src = data.image; img.className = 'w-28 h-28 object-cover rounded-md border'; imgPreview.appendChild(img);
    }
  }

  imageField.addEventListener('change', (e)=>{
    const file = e.target.files && e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = function(ev){
      imgPreview.innerHTML = '';
      const img = document.createElement('img'); img.src = ev.target.result; img.className = 'w-28 h-28 object-cover rounded-md border'; imgPreview.appendChild(img);
      // store temporary data attribute
      imageField.dataset.dataurl = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  saveBtn.addEventListener('click', ()=>{
    const current = load();
    current.name = nameField.value.trim() || current.name;
    current.summary = summaryField.value.trim() || current.summary;
    current.skills = skillsField.value.split(',').map(s=>s.trim()).filter(Boolean);
    if(imageField.dataset.dataurl){ current.image = imageField.dataset.dataurl; }
    localStorage.setItem('portfolioData', JSON.stringify(current));
    // inform the user and update other tabs
    alert('Saved locally. Open index.html (or refresh) to see changes.');
    window.dispatchEvent(new Event('storage')); // best-effort signal
  });

  resetBtn.addEventListener('click', ()=>{
    if(!confirm('Reset to default demo data? This will overwrite stored profile locally.')) return;
    localStorage.setItem('portfolioData', JSON.stringify(defaultData));
    show(defaultData);
    alert('Reset complete.');
    window.dispatchEvent(new Event('storage'));
  });

  // init
  show(load());
})();
