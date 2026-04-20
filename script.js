document.addEventListener('DOMContentLoaded', () => {

  // Menú lateral
  const hamburger = document.querySelector('.hamburger');
  const sidebar = document.getElementById('sidebar');
  const closeBtn = document.querySelector('.close-btn');

  if (hamburger && sidebar && closeBtn) {
    hamburger.addEventListener('click', () => sidebar.classList.add('active'));
    closeBtn.addEventListener('click', () => sidebar.classList.remove('active'));
  }

  // Cerrar sidebar al seleccionar opción
  document.querySelectorAll('.sidebar-links a').forEach(link => {
    link.addEventListener('click', () => {
      if (sidebar) sidebar.classList.remove('active');
    });
  });

  // Animación + scroll suave
  document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', function(e) {

      // Animación
      this.style.transition = 'all 0.2s';
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 200);

      // Scroll suave
      const targetId = this.getAttribute('href')?.substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        e.preventDefault();
        targetSection.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // Botones de descarga
  const downloadBtn = document.getElementById('download-btn');
  const bigDownloadBtn = document.getElementById('big-download-btn');

  function handleDownload(btn) {
    if (!btn) return;

    btn.style.transform = 'scale(0.92)';
    setTimeout(() => btn.style.transform = 'scale(1)', 250);

    setTimeout(() => {
      alert('¡Iniciando descarga de LUMEN.apk...\n\nProyecto EIAO - LUMEN');

      // ✅ MÉTODO CORRECTO DE DESCARGA
      const link = document.createElement('a');
      link.href = "files/app-debug.apk"; // Asegúrate que existe
      link.download = "https://drive.google.com/uc?export=download&id=1P6DaJzEIyrDm6cnpJISJwa8LrHQN7ytE";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

    }, 600);
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', (e) => {
      e.preventDefault();
      handleDownload(downloadBtn);
    });
  }

  if (bigDownloadBtn) {
    bigDownloadBtn.addEventListener('click', () => handleDownload(bigDownloadBtn));
  }

});
