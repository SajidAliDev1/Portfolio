 // ===== Utilities =====
    const $ = (q, el=document) => el.querySelector(q);
    const $$ = (q, el=document) => [...el.querySelectorAll(q)];

    // ===== Theme Toggle =====
    const applyTheme = (t) => document.documentElement.setAttribute('data-theme', t);
    const savedTheme = localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    applyTheme(savedTheme);
    const toggleTheme = () => {
      const t = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(t); localStorage.setItem('theme', t);
    };
    $('#themeBtn').addEventListener('click', toggleTheme);
    $('#themeBtn2').addEventListener('click', toggleTheme);

    // ===== Mobile Menu =====
    const mobileMenu = $('#mobileMenu');
    $('#menuBtn').addEventListener('click', () => mobileMenu.classList.toggle('show'));
    mobileMenu.addEventListener('click', (e)=>{ if(e.target.tagName==='A') mobileMenu.classList.remove('show'); });

    // ===== Hero 3D Tilt =====
    (function tiltCard(){
      const card = $('#tilt');
      const strength = 12;
      const glare = document.createElement('div');
      glare.style.position='absolute'; glare.style.inset='0'; glare.style.background='radial-gradient(circle at 50% 50%, rgba(255,255,255,.25), transparent 50%)'; glare.style.opacity='0'; glare.style.pointerEvents='none'; card.appendChild(glare);
      let raf=null;
      card.addEventListener('mousemove', (e)=>{
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width * 2 - 1;
        const y = (e.clientY - r.top) / r.height * 2 - 1;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(()=>{
          card.style.transform = `rotateY(${x*strength}deg) rotateX(${-y*strength}deg)`;
          glare.style.opacity='.9'; glare.style.background = `radial-gradient(circle at ${((x+1)/2)*100}% ${((y+1)/2)*100}%, rgba(255,255,255,.35), transparent 50%)`;
        });
      });
      ['mouseleave','blur'].forEach(ev=> card.addEventListener(ev, ()=>{
        card.style.transform=''; glare.style.opacity='0';
      }));
    })();

    // ===== Scroll Reveal =====
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target); } });
    }, { threshold: .18 });
    $$('.reveal').forEach(el => io.observe(el));

    // ===== Skills bars animate on view =====
    $$('.skill .bar > span').forEach(span => { span.style.width = '0%'; });
    const ioBars = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ const s=e.target; const target = s.getAttribute('style').match(/width:(\d+)%/); if(target){ requestAnimationFrame(()=> s.style.width = target[1]+'%'); } ioBars.unobserve(s); }});
    },{threshold:.4});
    $$('.skill .bar > span').forEach(s=> ioBars.observe(s));

    // ===== Modal logic for projects =====
    const modal = $('#modal');
    const mTitle = $('#mTitle');
    const mSummary = $('#mSummary');
    const mStack = $('#mStack');
    const mLive = $('#mLive');
    const mCode = $('#mCode');
    const openModal = (proj)=>{
      mTitle.textContent = proj.dataset.title;
      mSummary.textContent = proj.dataset.summary;
      mStack.textContent = proj.dataset.stack;
      mLive.href = proj.dataset.linkDemo || '#';
      mCode.href = proj.dataset.linkCode || '#';
      modal.classList.add('open');
      modal.setAttribute('aria-hidden','false');
    };
    const closeModal = ()=>{ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); };
    $$('#projects [data-open]').forEach(btn=> btn.addEventListener('click', ()=> openModal(btn.closest('.project'))));
    $('#mClose').addEventListener('click', closeModal);
    modal.addEventListener('click', (e)=>{ if(e.target===modal) closeModal(); });
    document.addEventListener('keydown', (e)=>{ if(e.key==='Escape' && modal.classList.contains('open')) closeModal(); });

    // ===== Contact form (client-side) =====
   // Initialize EmailJS with your Public Key
emailjs.init("WIBCYTsidxPegkMCD");  // Replace with my Public Key

const form = document.getElementById('contactForm');
const note = document.getElementById('note');

form.addEventListener('submit', function(e){
  e.preventDefault();

  const data = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    message: form.message.value.trim()
  };

  // Basic validation
  if(!data.name || !data.email || !data.message){
    note.textContent = 'Please fill all fields.';
    note.style.color = 'orange';
    return;
  }

  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)){
    note.textContent = 'Please enter a valid email.';
    note.style.color = 'red';
    return;
  }

  // Send email using EmailJS
  emailjs.send('service_boy00i8', 'template_b42y8h', data)
    .then(() => {
      note.textContent = 'Message sent successfully!';
      note.style.color = 'green';
      form.reset();
    }, error => {
      note.textContent = 'Oops! Something went wrong. Try again.';
      note.style.color = 'red';
      console.log(error);
    });
});


    // ===== CV Download (placeholder) =====
    $('#downloadCv').addEventListener('click', (e)=>{
      e.preventDefault();
      alert('Attach your resume PDF and change this link to point to it. Example: <a href=\"/Sajid-Ali-CV.pdf\">Download CV</a>');
    });

    // ===== Back to top, year =====
    $('#toTop').addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
    $('#year').textContent = new Date().getFullYear();