window.addEventListener('wheel', (event) => {
  if (event.deltaY !== 0) {
    event.preventDefault();
    window.scrollBy(event.deltaY, 0);
  }
}, { passive: false });