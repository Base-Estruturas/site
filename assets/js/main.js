// BASE Estruturas — interações
(function () {
  'use strict';

  // ========== Header scroll ==========
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 20) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ========== Mobile menu toggle ==========
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        nav.classList.remove('open');
      });
    });
  }

  // ========== Fade-up on scroll ==========
  const fadeEls = document.querySelectorAll('.fade-up');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -80px 0px' });
    fadeEls.forEach(el => io.observe(el));
  } else {
    fadeEls.forEach(el => el.classList.add('in'));
  }

  // ========== Projeto modal (página de projetos) ==========
  const projectModal = document.getElementById('project-modal');
  if (projectModal) {
    const modalImg = projectModal.querySelector('.modal-img');
    const modalTitle = projectModal.querySelector('.modal-title');
    const modalMeta = projectModal.querySelector('.modal-meta');
    const modalDesc = projectModal.querySelector('.modal-desc');
    const modalClose = projectModal.querySelector('.modal-close');

    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', () => {
        modalImg.src = card.dataset.img;
        modalImg.alt = card.dataset.title;
        modalTitle.textContent = card.dataset.title;
        modalMeta.innerHTML = card.dataset.meta.split('|').map(m => `<span>${m.trim()}</span>`).join('');
        modalDesc.textContent = card.dataset.desc;
        projectModal.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeModal = () => {
      projectModal.classList.remove('open');
      document.body.style.overflow = '';
    };

    modalClose.addEventListener('click', closeModal);
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && projectModal.classList.contains('open')) closeModal();
    });
  }

  // ========== Filtro de projetos ==========
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        document.querySelectorAll('.project-card').forEach(card => {
          if (filter === 'all' || card.dataset.tipo === filter) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ========== Form de contato (apenas redireciona para WhatsApp) ==========
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(contactForm);
      const nome = data.get('nome') || '';
      const email = data.get('email') || '';
      const tipo = data.get('tipo') || '';
      const mensagem = data.get('mensagem') || '';
      const texto = `Olá! Meu nome é ${nome}.\n\nE-mail: ${email}\nTipo de projeto: ${tipo}\n\n${mensagem}`;
      const url = `https://wa.me/5551997454974?text=${encodeURIComponent(texto)}`;
      window.open(url, '_blank');
    });
  }

  // ========== Marca link ativo ==========
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

})();
