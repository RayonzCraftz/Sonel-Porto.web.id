if (window.lucide) {
  lucide.createIcons();
}

// ================================
// 1. BILINGUAL DICTIONARY (EN / ID)
// ================================
const translations = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.experiences': 'Experiences',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',

    'hero.welcome': 'Hi! This is',
    'hero.desc':
      'Grade 11 student based in Bandar Lampung, Indonesia. Aspiring Cloud DevOps Engineer focusing on AWS (Primary) & Azure (Secondary), crafting resilient infrastructure with Terraform, Docker, Kubernetes, and Cloudflare.',
    'hero.ctaAbout': 'About Me',
    'hero.ctaProjects': 'View About Me',
    'hero.ctaContact': 'Contact Me',
    'hero.findMe': 'FIND ME',
    'hero.photoTag': 'PHOTO SLOT',
    'hero.cardRole': 'Cloud DevOps Engineer',

    'about.heading': 'About Me',
    'about.ctaExp': 'View Experiences',
    'about.eduVal': 'Grade 11 Student',
    'about.bio1':
      "I'm a Grade 11 student living in Bandar Lampung, Lampung Province, with a clear ambition: becoming a professional Cloud DevOps Engineer specializing in AWS (Primary) and Microsoft Azure (Secondary).",
    'about.bio2':
      'Since 2024, I have been active in server support, cloud infrastructure, and development—founding Naxo Studio and contributing to NexusStudio, NexusCloud, Yuiichi Cloud, and MizuNetwork.',
    'about.stackTitle': 'Tech Stack',
    'about.catCloud': 'Cloud Platforms',
    'about.catAuto': 'Automation & Infra',
    'about.catTools': 'Version Control & OS',
    'about.catLang': 'Programming',
    'about.statProjSub': 'Cloud & Web Works Built',
    'about.statExpSub': 'Years in Cloud & Dev',

    'exp.heading': 'Experiences',
    'exp.present': 'Present',
    'exp.active': 'Active',
    'exp.years': 'Years',
    'exp.future': 'Future',
    'exp.xavier.role': 'Haxo Studio | Best Solutions',
    'exp.xavier.desc':
      'Founded Haxo Studio to lead Marketplace of Digital Products about Website Development, Domain Selling, and App Premium.',
    'exp.nexusStudio.role': 'NexusStudio',
    'exp.nexusStudio.desc':
      'Managing Studio of NexusGroup for selling server services, cloud hosting packages, digital products, and overseeing daily client order fulfillment.',
    'exp.nexusCloud.role': 'NexusCloud',
    'exp.nexusCloud.desc':
      "Handled problem of client's server operations, troubleshooting, Cloudflare DNS routing, and technical support for 3 years.",
    'exp.yuiichi.role': 'Yuiichi Cloud',
    'exp.yuiichi.desc':
      'Provided dedicated server support, diagnosed hosting and network issues, assisted clients with configuration, and maintained stable server uptime.',
    'exp.mizu.role': 'MizuNetwork',
    'exp.mizu.desc':
      'Developed infrastructure of Cloud (Azure), Created VPS, Configured Ubuntu 20.04, Installed pterodactyl panel & node, as well as maintaining infra.',
    'exp.next.role': "What's the next??",
    'exp.next.company': 'Next Cloud Milestone',
    'exp.next.desc':
      'Aiming for AWS & Azure certifications, enterprise DevOps engineering, and building larger cloud-native systems.',

    'projects.heading': 'Projects',
    'projects.t1': 'Personal Portfolio Web',
    'projects.p1':
      'Black & luxury gold portfolio website featuring GSAP animations, Lenis smooth scroll, and EN/ID bilingual support.',
    'projects.t2': 'FunCode Learning Web',
    'projects.p2':
      'Interactive coding adventure platform for beginners to learn HTML & CSS through guided missions and star rewards.',
    'projects.p3':
      'Official marketplace & web platform for Haxo Studio offering website development, domain services, and digital products.',
    'projects.viewBtn': 'View The Project',

    'contact.heading': 'Contact Me',
    'contact.formTitle': 'Get in Touch',
    'contact.desc': 'Have a cloud project, collaboration, or question? Send a direct message below.',
    'contact.namePh': 'Your Name',
    'contact.emailPh': 'Email Address',
    'contact.msgPh': 'Your Message...',
    'contact.send': 'Send Message',
    'contact.sent': 'Message prepared! Thank you for reaching out.',
    'contact.infoTitle': 'Direct Information',
    'contact.infoSub': 'Always open to connect with fellow engineers, studios, and cloud teams.',
    'contact.lblName': 'Name',
    'contact.lblLoc': 'Location',
    'contact.lblFocus': 'Specialization',

    'footer.desc': 'Aspiring Cloud DevOps Engineer building resilient infrastructure from Bandar Lampung.',
    'footer.connect': 'CONNECT',
    'footer.top': 'Back to Top'
  },

  id: {
    'nav.home': 'Beranda',
    'nav.about': 'Tentang',
    'nav.experiences': 'Pengalaman',
    'nav.projects': 'Project',
    'nav.contact': 'Kontak',

    'hero.welcome': 'Hai! Saya adalah',
    'hero.desc':
      'Siswa kelas 11 berdomisili di Bandar Lampung, Indonesia. Bercita-cita menjadi Cloud DevOps Engineer dengan fokus AWS (Utama) & Azure (Kedua), membangun infrastruktur tangguh dengan Terraform, Docker, Kubernetes, dan Cloudflare.',
    'hero.ctaAbout': 'Tentang Saya',
    'hero.ctaProjects': 'Lihat Project',
    'hero.ctaContact': 'Hubungi Saya',
    'hero.findMe': 'TEMUKAN SAYA',
    'hero.photoTag': 'SLOT FOTO',
    'hero.cardRole': 'Cloud DevOps Engineer',

    'about.heading': 'Tentang Saya',
    'about.ctaExp': 'Lihat Pengalaman',
    'about.eduVal': 'Siswa Kelas 11',
    'about.bio1':
      'Saya adalah siswa kelas 11 di Kota Bandar Lampung, Provinsi Lampung, dengan cita-cita menjadi Cloud DevOps Engineer profesional dengan spesialisasi AWS (Utama) dan Microsoft Azure (Kedua).',
    'about.bio2':
      'Sejak 2024, saya aktif di bidang server support, infrastruktur cloud, dan pengembangan—mendirikan Naxo Studio serta berkontribusi di NexusStudio, NexusCloud, Yuiichi Cloud, dan MizuNetwork.',
    'about.stackTitle': 'Tech Stack',
    'about.catCloud': 'Platform Cloud',
    'about.catAuto': 'Otomasi & Infra',
    'about.catTools': 'Version Control & OS',
    'about.catLang': 'Pemrograman',
    'about.statProjSub': 'Karya Cloud & Web',
    'about.statExpSub': 'Tahun di Cloud & Dev',

    'exp.heading': 'Pengalaman',
    'exp.present': 'Sekarang',
    'exp.active': 'Aktif',
    'exp.years': 'Tahun',
    'exp.future': 'Mendatang',
    'exp.xavier.role': 'Haxo Studio | Solusi Terbaik',
    'exp.xavier.desc':
      'Mendirikan Haxo Studio untuk memimpin Marketplace Produk Digital meliputi Pembuatan Website, Penjualan Domain, dan Aplikasi Premium.',
    'exp.nexusStudio.role': 'NexusStudio',
    'exp.nexusStudio.desc':
      'Mengelola Studio dari NexusGroup untuk penjualan layanan server, paket cloud hosting, produk digital, serta memastikan kelancaran pesanan klien.',
    'exp.nexusCloud.role': 'NexusCloud',
    'exp.nexusCloud.desc':
      'Menangani permasalahan operasional server klien, troubleshooting, routing DNS Cloudflare, serta dukungan teknis selama 3 tahun.',
    'exp.yuiichi.role': 'Yuiichi Cloud',
    'exp.yuiichi.desc':
      'Memberikan dukungan server khusus, mendiagnosis kendala hosting dan jaringan, membantu konfigurasi klien, serta menjaga uptime server tetap stabil.',
    'exp.mizu.role': 'MizuNetwork',
    'exp.mizu.desc':
      'Mengembangkan infrastruktur Cloud (Azure), membuat VPS, konfigurasi Ubuntu 20.04, instalasi panel & node Pterodactyl, serta pemeliharaan infrastruktur.',
    'exp.next.role': 'Apa Selanjutnya??',
    'exp.next.company': 'Target Cloud Berikutnya',
    'exp.next.desc':
      'Mengejar sertifikasi AWS & Azure, engineering DevOps skala enterprise, dan membangun sistem cloud-native yang lebih besar.',

    'projects.heading': 'Project',
    'projects.t1': 'Web Portofolio Pribadi',
    'projects.p1':
      'Website portofolio bertema hitam & emas mewah dengan animasi GSAP, Lenis smooth scroll, serta fitur 2 bahasa EN/ID.',
    'projects.t2': 'Web Belajar FunCode',
    'projects.p2':
      'Platform petualangan belajar coding interaktif untuk pemula mempelajari HTML & CSS melalui misi terpandu dan hadiah bintang.',
    'projects.p3':
      'Platform web & marketplace resmi Haxo Studio untuk layanan pembuatan website, penjualan domain, dan produk digital.',
    'projects.viewBtn': 'View The Project',

    'contact.heading': 'Hubungi Saya',
    'contact.formTitle': 'Kirim Pesan',
    'contact.desc': 'Ada project cloud, kolaborasi, atau pertanyaan? Kirim pesan langsung di bawah ini.',
    'contact.namePh': 'Nama Anda',
    'contact.emailPh': 'Alamat Email',
    'contact.msgPh': 'Pesan Anda...',
    'contact.send': 'Kirim Pesan',
    'contact.sent': 'Pesan siap dikirim! Terima kasih telah menghubungi.',
    'contact.infoTitle': 'Informasi Langsung',
    'contact.infoSub': 'Selalu terbuka untuk terhubung dengan sesama engineer, studio, dan tim cloud.',
    'contact.lblName': 'Nama',
    'contact.lblLoc': 'Domisili',
    'contact.lblFocus': 'Spesialisasi',

    'footer.desc': 'Calon Cloud DevOps Engineer yang membangun infrastruktur tangguh dari Bandar Lampung.',
    'footer.connect': 'TERHUBUNG',
    'footer.top': 'Kembali ke Atas'
  }
};

let currentLang = localStorage.getItem('portfolio_lang') || 'en';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('portfolio_lang', lang);
  document.documentElement.lang = lang;

  const dict = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  document.querySelectorAll('.lang-opt').forEach((opt) => {
    opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
  });
}

document.getElementById('langToggle')?.addEventListener('click', () => {
  applyLanguage(currentLang === 'en' ? 'id' : 'en');
});

applyLanguage(currentLang);

// ================================
// 2. STARFIELD CANVAS
// ================================
const canvas = document.getElementById('starfield');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let stars = [];
  let w, h;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    stars = Array.from({ length: 85 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.3,
      alpha: Math.random() * 0.6 + 0.2,
      speed: Math.random() * 0.015 + 0.005,
      gold: Math.random() > 0.72
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    stars.forEach((s) => {
      s.alpha += s.speed;
      const a = 0.25 + Math.abs(Math.sin(s.alpha)) * 0.65;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.gold ? `rgba(245, 197, 24, ${a})` : `rgba(255, 255, 255, ${a * 0.75})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
}

// ================================
// 3. TYPING EFFECT
// ================================
const typingEl = document.getElementById('typingText');
const phrases = [
  'Cloud DevOps Engineer',
  'Founder @ Haxo Studio',
  'Interest in AWS & Azure'
];
let phraseIdx = 0;
let charIdx = 0;
let deleting = false;

function typeLoop() {
  if (!typingEl) return;
  const current = phrases[phraseIdx];
  typingEl.textContent = current.slice(0, charIdx);

  if (!deleting && charIdx < current.length) {
    charIdx++;
    setTimeout(typeLoop, 75);
  } else if (!deleting && charIdx === current.length) {
    deleting = true;
    setTimeout(typeLoop, 1800);
  } else if (deleting && charIdx > 0) {
    charIdx--;
    setTimeout(typeLoop, 40);
  } else {
    deleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    setTimeout(typeLoop, 300);
  }
}
typeLoop();

// ================================
// 4. 3D LANYARD ID CARD TILT
// ================================
const idCard = document.getElementById('idCard');
if (idCard && window.matchMedia('(hover: hover)').matches) {
  idCard.addEventListener('mousemove', (e) => {
    const rect = idCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    idCard.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg) translateZ(0)`;
  });
  idCard.addEventListener('mouseleave', () => {
    idCard.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0)';
  });
}

// ================================
// 5. LENIS + GSAP SCROLLTRIGGER (Smooth Entrance & All Sections)
// ================================
gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  duration: 1.25,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true
});

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId && targetId.length > 1) {
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        lenis.scrollTo(targetEl, { offset: 0 });
        mobileDrawer?.classList.remove('open');
        mobileMenuBtn?.setAttribute('aria-expanded', 'false');
      }
    }
  });
});

// Silky-smooth & Cinematic First Load Hero & Navbar Timeline
const heroTl = gsap.timeline({ defaults: { ease: 'expo.out' } });

heroTl
  .fromTo(
    '.pill-navbar',
    { y: -34, autoAlpha: 0, scale: 0.96 },
    { y: 0, autoAlpha: 1, scale: 1, duration: 1.35, clearProps: 'transform' }
  )
  .fromTo(
    '.pill-navbar .nav-link, .pill-navbar .lang-toggle',
    { y: -10, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08, clearProps: 'transform' },
    '-=0.95'
  )
  .fromTo(
    '.hero-title span',
    { y: 48, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 1.45, stagger: 0.22, clearProps: 'transform' },
    '-=0.75'
  )
  .fromTo(
    '.gs-hero:not(.hero-title)',
    { y: 36, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 1.35, stagger: 0.18, clearProps: 'transform' },
    '-=1.0'
  )
  .fromTo(
    '.gs-hero-visual',
    { y: -85, rotation: -4, scale: 0.94, autoAlpha: 0 },
    { y: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 1.75, ease: 'power4.out', clearProps: 'transform' },
    '-=1.35'
  );

// ScrollTrigger: Section Titles (Explicit GSAP on every section title)
gsap.utils.toArray('.centered-title').forEach((title) => {
  gsap.fromTo(
    title,
    { y: 36, autoAlpha: 0, scale: 0.97 },
    {
      y: 0,
      autoAlpha: 1,
      scale: 1,
      duration: 1.15,
      ease: 'expo.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: title, start: 'top 88%', once: true }
    }
  );
});

// ScrollTrigger: About, Contact & Content Blocks
gsap.utils.toArray('.gs-reveal:not(.centered-title)').forEach((el) => {
  gsap.fromTo(
    el,
    { y: 34, autoAlpha: 0 },
    {
      y: 0,
      autoAlpha: 1,
      duration: 1.0,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: el, start: 'top 86%', once: true }
    }
  );
});

// ScrollTrigger: About 3 Stat Cards
gsap.fromTo(
  '.gs-stat',
  { y: 30, scale: 0.96, autoAlpha: 0 },
  {
    y: 0,
    scale: 1,
    autoAlpha: 1,
    duration: 0.8,
    stagger: 0.12,
    ease: 'power3.out',
    clearProps: 'transform',
    scrollTrigger: { trigger: '.stats-cards-grid', start: 'top 86%', once: true }
  }
);

// ScrollTrigger: Experiences 6 Cards
gsap.fromTo(
  '.gs-exp',
  { y: 32, scale: 0.97, autoAlpha: 0 },
  {
    y: 0,
    scale: 1,
    autoAlpha: 1,
    duration: 0.8,
    stagger: 0.09,
    ease: 'power3.out',
    clearProps: 'transform',
    scrollTrigger: { trigger: '.exp-cards-grid', start: 'top 85%', once: true }
  }
);

// ScrollTrigger: Projects 6 Cards
gsap.fromTo(
  '.gs-proj',
  { y: 32, scale: 0.97, autoAlpha: 0 },
  {
    y: 0,
    scale: 1,
    autoAlpha: 1,
    duration: 0.8,
    stagger: 0.09,
    ease: 'power3.out',
    clearProps: 'transform',
    scrollTrigger: { trigger: '.projects-card-grid', start: 'top 85%', once: true }
  }
);

// ScrollTrigger: Footer
gsap.fromTo(
  '.site-footer',
  { y: 24, autoAlpha: 0 },
  {
    y: 0,
    autoAlpha: 1,
    duration: 0.8,
    ease: 'power3.out',
    clearProps: 'transform',
    scrollTrigger: { trigger: '.site-footer', start: 'top 95%', once: true }
  }
);

// ================================
// 6. ACTIVE NAVBAR & MOBILE DRAWER
// ================================
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');

window.addEventListener('scroll', () => {
  let currentId = 'home';
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 220) {
      currentId = sec.getAttribute('id');
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
});

mobileMenuBtn?.addEventListener('click', () => {
  const isOpen = mobileDrawer.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

// ================================
// 7. CONTACT FORM
// ================================
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const senderName = document.getElementById('name')?.value.trim() || '';
  const senderEmail = document.getElementById('email')?.value.trim() || '';
  const senderMsg = document.getElementById('message')?.value.trim() || '';

  const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName}`);
  const body = encodeURIComponent(`Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${senderMsg}`);
  window.location.href = `mailto:contact@raffasonelbeckam.web.id?subject=${subject}&body=${body}`;

  if (formStatus) {
    formStatus.textContent = translations[currentLang]['contact.sent'];
    contactForm.reset();
    setTimeout(() => (formStatus.textContent = ''), 4500);
  }
});
