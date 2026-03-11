(() => {
  const items = Array.from(document.querySelectorAll('.copy-item'));
  if (!items.length || !navigator.clipboard) return;

  const timeouts = new WeakMap();

  const copyText = (text) => {
    return navigator.clipboard.writeText(text);
  };

  items.forEach((item) => {
    const target = item.querySelector('.copy-item__text');
    if (!target) return;

    item.style.cursor = 'pointer';

    item.addEventListener('click', () => {
      const text = target.innerText.trim();
      if (!text) return;

      copyText(text)
        .then(() => {
          item.classList.add('is-copy-ok');

          if (timeouts.has(item)) {
            clearTimeout(timeouts.get(item));
          }

          const t = setTimeout(() => {
            item.classList.remove('is-copy-ok');
            timeouts.delete(item);
          }, 3000);

          timeouts.set(item, t);
        })
        .catch(() => {
          // на случай отказа разрешений — молча игнорируем
        });
    });
  });
})();

