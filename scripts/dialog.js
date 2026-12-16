const saveButton = document.querySelector('.save-button');
const saveDialog = document.querySelector('.dialog');

saveButton.addEventListener('click', () => {
  saveDialog.showModal();
});

// При открытии через file:// браузер блокирует внешний SVG в use.
document.querySelectorAll('.floppy use').forEach((use) => {
  const href = use.dataset.href;
  if (location.protocol !== 'file:') {
    use.setAttribute('href', href);
    return;
  }

  const icon = use.closest('svg');
  const image = new Image();
  image.src = href.split('#')[0];
  image.alt = '';
  image.className = icon.getAttribute('class');
  if (icon.classList.contains('save-button__icon')) {
    image.classList.add('save-button__icon_local');
  }
  icon.replaceWith(image);
});
