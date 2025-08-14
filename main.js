// Año dinámico en el footer
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Comprobación simple de disponibilidad del APK
  const downloadButtons = document.querySelectorAll('a[href="apk/LoveRun.apk"]');
  if (downloadButtons.length) {
    fetch('apk/LoveRun.apk', { method: 'HEAD' })
      .then(res => {
        if (!res.ok) throw new Error('No disponible');
        downloadButtons.forEach(btn => btn.classList.add('available'));
      })
      .catch(() => {
        downloadButtons.forEach(btn => {
          btn.setAttribute('aria-disabled', 'true');
          btn.classList.add('disabled');
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('El APK aún no está disponible. Sube el archivo a la carpeta "apk" con el nombre "LoveRun.apk".');
          });
        });
      });
  }
});


