(() => {
  'use strict';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    document.documentElement.classList.add('js-motion');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
  }

  const progress = document.querySelector('.reading-progress');
  let scheduled = false;
  const updateProgress = () => {
    const range = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${range > 0 ? Math.min(100, window.scrollY / range * 100) : 0}%`;
    scheduled = false;
  };
  window.addEventListener('scroll', () => {
    if (!scheduled) { requestAnimationFrame(updateProgress); scheduled = true; }
  }, {passive:true});
  window.addEventListener('resize', updateProgress);
  updateProgress();

  const story = document.getElementById('story-dialog');
  const launch = document.getElementById('launch-dialog');
  function openDialog(dialog) {
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('dialog-open');
  }
  document.querySelectorAll('[data-open-story]').forEach(button => {
    button.addEventListener('click', () => openDialog(story));
  });
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.querySelector('[data-close-dialog]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  });
  const readerTheme = document.getElementById('reader-theme');
  readerTheme.addEventListener('click', () => {
    const isDark = story.classList.toggle('dark-reader');
    readerTheme.setAttribute('aria-pressed', String(isDark));
    readerTheme.textContent = isDark ? 'Leitura clara' : 'Leitura escura';
  });
  document.getElementById('reader-cta').addEventListener('click', () => {
    story.close();
    document.getElementById('livro').scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  const product = window.MACABRAS_PRODUCT || {};
  const price = document.querySelector('[data-price]');
  if (product.priceLabel) {
    price.hidden = false;
    const prefix = document.createElement('small');
    prefix.textContent = 'E-book digital';
    price.append(prefix, document.createTextNode(product.priceLabel));
  }
  let checkoutUrl = null;
  if (product.checkoutUrl) {
    try {
      const parsed = new URL(product.checkoutUrl);
      if (parsed.protocol === 'https:') checkoutUrl = parsed.href;
    } catch { /* Keep the launch state until a valid HTTPS checkout is provided. */ }
  }
  if (checkoutUrl) {
    document.querySelector('[data-availability]').textContent = 'SUA PRÓXIMA LEITURA COMEÇA AQUI';
    document.querySelector('[data-buy]').textContent = 'Quero comprar o e-book';
    document.querySelector('[data-buy]').setAttribute('href', checkoutUrl);
    document.querySelector('[data-purchase-note]').textContent = product.purchaseNote || 'Confira os detalhes da compra no checkout.';
    document.querySelector('[data-faq-purchase]').textContent = 'Sim. Toque em “Quero comprar o e-book” para abrir a página de pagamento e consultar as condições de compra e entrega.';
  }
  document.querySelector('[data-buy]').addEventListener('click', event => {
    if (!checkoutUrl) { event.preventDefault(); openDialog(launch); }
  });
})();
