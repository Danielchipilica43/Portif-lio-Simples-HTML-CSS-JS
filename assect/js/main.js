
  const projectsData = [
    {
      title: "Gestão Académica",
      description: "Sistema de Gestão escolar, com foco na inscrição e matriculas",
      tags: ["Nextjs", "Prisma","Tailwindcss"],
      img: "assect/img/project.jpeg"
    },
    {
      title: "Em Andamento...",
      description: "Gerador de Senha",
      tags: ["React", "Mysql", "CSS3"],
      img: "assect/img/projecto-wait.jpg"
    }    
  ];

  const skillsList = [
    { name: "HTML5/CSS3", icon: "fab fa-html5" },
    { name: "JavaScript (ES6+)", icon: "fab fa-js" },
    { name: "React.js", icon: "fab fa-react" },
    { name: "Tailwind CSS", icon: "fas fa-wind" },
    { name: "Node.js", icon: "fab fa-node-js" },
    { name: "Next.js", icon: "fas fa-code" },
    { name: "Git/Github", icon: "fab fa-github" }
  ];

  // renderizar projetos (escalável)
  function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    projectsData.forEach(proj => {
      const card = document.createElement('div');
      card.className = 'project-card fade-up';
      card.innerHTML = `
        <div class="card-img">
          <img src="${proj.img}" alt="${proj.title}" height="200px">
        </div>
        <div class="card-content">
          <h3>${proj.title}</h3>
          <p style="color: #475569; margin: 0.5rem 0;">${proj.description}</p>
          <div class="card-tags">
            ${proj.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function renderSkills() {
    const skillsContainer = document.getElementById('skillsList');
    if (!skillsContainer) return;
    skillsContainer.innerHTML = '';
    skillsList.forEach(skill => {
      const span = document.createElement('div');
      span.className = 'skill-item';
      span.innerHTML = `<i class="${skill.icon}"></i> ${skill.name}`;
      skillsContainer.appendChild(span);
    });
  }

  // menu mobile responsivo
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinksEl = document.getElementById('navLinks');
  if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
      navLinksEl.classList.toggle('active');
    });
  }

  // Fechar menu ao clicar em link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('active');
    });
  });

  // Smooth scroll para links internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === "#") return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Formulário com validação + feedback (simulação envio)
  const contactForm = document.getElementById('contactForm');
  const feedbackDiv = document.getElementById('formFeedback');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('formName').value.trim();
      const email = document.getElementById('formEmail').value.trim();
      const message = document.getElementById('formMsg').value.trim();
      if (!name || !email || !message) {
        feedbackDiv.innerHTML = '<span style="color:#b91c1c;"><i class="fas fa-exclamation-circle"></i> Por favor, preencha todos os campos.</span>';
        setTimeout(() => { feedbackDiv.innerHTML = ''; }, 3000);
        return;
      }
      if (!email.includes('@') || !email.includes('.')) {
        feedbackDiv.innerHTML = '<span style="color:#b91c1c;"><i class="fas fa-envelope"></i> E-mail inválido.</span>';
        setTimeout(() => { feedbackDiv.innerHTML = ''; }, 3000);
        return;
      }
      // simular envio (escalável, poderia conectar API)
      feedbackDiv.innerHTML = '<span style="color:#15803d;"><i class="fas fa-check-circle"></i> Mensagem enviada! Em breve retornarei.</span>';
      contactForm.reset();
      setTimeout(() => { feedbackDiv.innerHTML = ''; }, 4000);
    });
  }

  // Intersection Observer para animação fade-up (tornar UX mais bonita)
  const fadeElements = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  
  // Adicionar classe fade-up aos elementos que queremos animar: projects cards (após render), skill items
  function applyFadeObserver() {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => card.classList.add('fade-up'));
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(skill => skill.classList.add('fade-up'));
    const newFadeElems = document.querySelectorAll('.fade-up');
    newFadeElems.forEach(el => observer.observe(el));
  }

  // Inicializar renderização e depois aplicar observer
  renderProjects();
  renderSkills();

  // pequeno delay para garantir elementos no DOM após renderização dinâmica
  setTimeout(() => {
    applyFadeObserver();
    // também observar título e contato para suavidade
    const titles = document.querySelectorAll('.section-title');
    titles.forEach(t => t.classList.add('fade-up'));
    const contactDiv = document.querySelector('.contact-flex');
    if(contactDiv) contactDiv.classList.add('fade-up');
    const heroContent = document.querySelector('.hero-content');
    if(heroContent) heroContent.classList.add('fade-up');
    const heroImg = document.querySelector('.hero-image');
    if(heroImg) heroImg.classList.add('fade-up');
    
    const allExtra = document.querySelectorAll('.section-title, .contact-flex, .hero-content, .hero-image');
    allExtra.forEach(el => observer.observe(el));
  }, 100);

  // adicionar fallback para avatar caso imagem não exista (já temos avatar-fallback)
  // suporte ao tema oscuro/light consistente e flexível - sem mudanças bruscas

  // Toque final: garantir que cards sejam clicáveis com leve feedback (alert opcional ou redirecionamento futuro)
  const attachProjectClick = () => {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
      card.addEventListener('click', () => {
        // exemplo de interação simples (ux)
        console.log('Projeto detalhado em breve — estrutura modular');
        // Pode futuramente abrir modal, criando flexibilidade.
        alert('✨ Em breve mais detalhes interativos! Este projeto faz parte do meu workflow ágil.');
      });
    });
  };
  // após renderização ...
  setTimeout(attachProjectClick, 200);
  // também adicionar funções para novos projetos dinâmicos se necessário (já é escalável, só adicionar no array projectsData)

  // garantir navegação ativa no scroll (somente estético)
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
      link.classList.remove('active-style');
      if (link.getAttribute('href') === `#${current}`) {
        link.style.color = '#3b82f6';
      } else {
        link.style.color = '#1e293b';
      }
    });
  });