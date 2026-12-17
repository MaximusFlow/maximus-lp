// On a client's site this button opens their own WhatsApp. Here it only says so.
(() => {
  const n = document.querySelector('.aviso');
  let t;
  document.querySelectorAll('.zap').forEach(b => b.addEventListener('click', () => {
    n.textContent = 'No seu site, este botão abre o WhatsApp da sua empresa.';
    n.classList.add('on');
    clearTimeout(t);
    t = setTimeout(() => n.classList.remove('on'), 3200);
  }));
})();
