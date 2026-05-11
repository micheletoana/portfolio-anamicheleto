/* =============================================
   script.js · lógica global do portfólio
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. HIGHLIGHT DO LINK ATIVO NA NAV ─────────────────
  // Pega o nome do arquivo atual (ex: "sobre.html") e
  // marca o link correspondente com a classe "active"
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });


  // ── 2. MENU HAMBÚRGUER (MOBILE) ───────────────────────
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Fecha o menu ao clicar em qualquer link
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }


  // ── 3. ANIMAÇÃO DE REVELAÇÃO AO ROLAR (IntersectionObserver) ──
  //
  // Por quê IntersectionObserver e não scroll + getBoundingClientRect?
  // Porque o Observer é gerido pelo browser em thread separada — não
  // bloqueia o main thread e não causa layout thrashing.
  //
  // Cada elemento com classe "reveal" começa invisível (no CSS:
  // opacity:0 + translateY(28px)) e recebe a classe "visible"
  // assim que entra na viewport.

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Para de observar após revelar — sem necessidade de repetir
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }  // dispara quando 12% do elemento está visível
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


  // ── 4. NAV COM FUNDO MAIS OPACO AO ROLAR ─────────────
  const navEl = document.querySelector('nav');
  if (navEl) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        navEl.style.background = 'rgba(10,10,15,0.97)';
      } else {
        navEl.style.background = 'rgba(10,10,15,0.85)';
      }
    }, { passive: true });
    // passive:true → diz ao browser que não vamos chamar preventDefault()
    // permitindo scroll mais suave em mobile
  }


  // ── 5. FORMULÁRIO DE CONTATO (SIMULADO) ──────────────
  //
  // GitHub Pages é hospedagem estática — não executa código no servidor.
  // Por isso não há back-end real aqui. Em produção, você pode usar
  // Formspree, Netlify Forms, EmailJS etc. para envio real.
  //
  // Por agora: validação no front + feedback visual.

  const form       = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault(); // impede o envio padrão (recarregaria a página)

      const nome    = form.querySelector('#nome').value.trim();
      const email   = form.querySelector('#email').value.trim();
      const mensagem = form.querySelector('#mensagem').value.trim();

      // Validação simples
      if (!nome || !email || !mensagem) {
        showStatus('Preencha todos os campos.', false);
        return;
      }

      // Regex básica de e-mail
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailOk) {
        showStatus('Informe um e-mail válido.', false);
        return;
      }

      // Simula envio (substitua por fetch() ao integrar Formspree etc.)
      showStatus('✓ Mensagem recebida! Responderei em breve.', true);
      form.reset();
    });
  }

  function showStatus(msg, success) {
    if (!formStatus) return;
    formStatus.textContent = msg;
    formStatus.className = 'form-status ' + (success ? 'success' : 'error');
    formStatus.style.display = 'block';
    // Oculta após 5 segundos
    setTimeout(() => { formStatus.style.display = 'none'; }, 5000);
  }


  // ── 6. EFEITO TYPING NO HERO (só na index) ───────────
  const typingTarget = document.getElementById('typing-text');
  if (typingTarget) {
    const phrases = [
      'Especialista em Implantação Digital',
      'Arquiteta de Fluxos Conversacionais',
      'Desenvolvedora C# Júnior',
      'Integradora REST & SOAP',
    ];

    let phraseIndex = 0;
    let charIndex   = 0;
    let deleting    = false;

    function typeLoop() {
      const current = phrases[phraseIndex];

      if (!deleting) {
        // Adiciona um caractere
        typingTarget.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          // Terminou de escrever — pausa antes de deletar
          deleting = true;
          setTimeout(typeLoop, 1800);
          return;
        }
      } else {
        // Remove um caractere
        typingTarget.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }

      // Velocidade: deletar é mais rápido que escrever
      const speed = deleting ? 45 : 90;
      setTimeout(typeLoop, speed);
    }

    typeLoop();
  }

});
