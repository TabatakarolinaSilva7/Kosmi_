// KOSMI | interações do site
document.addEventListener('DOMContentLoaded', () => {
  // Atualiza automaticamente o ano do rodapé.
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Menu responsivo: abre e fecha ao clicar no botão.
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Animação discreta dos elementos quando entram na tela.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  // Filtros do portfólio: Todos, Social, Vídeos e Catálogos.
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioTiles = document.querySelectorAll('.portfolio-tile');
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(item => item.classList.remove('selected'));
      button.classList.add('selected');
      const filter = button.dataset.filter;
      portfolioTiles.forEach(tile => {
        tile.hidden = filter !== 'all' && tile.dataset.category !== filter;
      });
    });
  });

  // Formulário: valida os campos e prepara uma mensagem no WhatsApp.
  const form = document.querySelector('#contact-form');
  if (form) {
    const feedback = form.querySelector('.form-feedback');
    const fields = [...form.querySelectorAll('input, textarea, select')];

    fields.forEach(field => {
      field.addEventListener('input', () => {
        field.classList.remove('valid', 'invalid');
        if (field.checkValidity() && field.value.trim()) field.classList.add('valid');
        else if (field.value.trim()) field.classList.add('invalid');
      });
      field.addEventListener('change', () => {
        field.classList.remove('valid', 'invalid');
        if (field.checkValidity() && field.value.trim()) field.classList.add('valid');
        else if (field.value.trim()) field.classList.add('invalid');
      });
    });

    form.addEventListener('submit', event => {
      event.preventDefault();
      let firstInvalid = null;
      fields.forEach(field => {
        field.classList.remove('valid', 'invalid');
        if (!field.checkValidity() || !field.value.trim()) {
          field.classList.add('invalid');
          if (!firstInvalid) firstInvalid = field;
        } else {
          field.classList.add('valid');
        }
      });

      if (firstInvalid) {
        feedback.textContent = 'Confira os campos destacados antes de continuar.';
        feedback.className = 'form-feedback error';
        firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      const message = `Olá, KOSMI! Meu nome é ${data.get('name')}.\nE-mail: ${data.get('email')}\nServiço: ${data.get('service')}\nSobre meu projeto: ${data.get('message')}`;
      feedback.textContent = 'Tudo certo! Vamos abrir o WhatsApp para você enviar sua mensagem.';
      feedback.className = 'form-feedback success';
      window.open(`https://wa.me/5534998917495?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    });
  }
});
