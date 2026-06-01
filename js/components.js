const navbarHTML = `
<header class="navbar">
  <div class="navbar-marca">
    <a href="index.html" class="logo">
      <span class="logo-icono">S</span>
      <span class="logo-texto">SenaApp</span>
    </a>
  </div>
  <nav class="navbar-nav">
    <ul class="nav-lista">
      <li><a href="index.html" class="nav-link">Inicio</a></li>
      <li><a href="cursos.html" class="nav-link">📚 Cursos</a></li>
      <li class="nav-buscador">
        <span class="buscar-icono">🔍</span>
        <input type="text" placeholder="¿Qué quieres aprender?" class="buscar-input">
      </li>
      <li class="nav-item tiene-dropdown">
        <a href="#" class="nav-link">Páginas <span class="flecha">▾</span></a>
        <ul class="dropdown">
          <li><a href="cursos.html">Cursos</a></li>
          <li><a href="resumen.html">Resumen del curso</a></li>
          <li><a href="instructor.html">Perfil del instructor</a></li>
        </ul>
      </li>
    </ul>
  </nav>
  <div class="navbar-cta"><a href="cursos.html" class="btn btn-primary">Comenzar</a></div>
  <button class="hamburger" id="btn-menu">☰</button>
</header>
`;

const footerHTML = `
.footer{
    background: var(--azul-noche);
    padding:60px 5% 24px;
}
  <div class="container">
    <div class="footer-grid">
      <div>
        <div style="color:#FFF; font-weight:700; margin-bottom:15px;"><span class="logo-icono" style="display:inline-flex;">S</span> SenaApp</div>
        <p>📍 Calle 153, Plaza Williamson</p><p>📞 +57 (062) 109-9222</p>
      </div>
      <div><h5>Empresa</h5><ul><li><a href="instructor.html">Acerca de</a></li><li><a href="#">Carreras <span class="badge-footer">Contratando</span></a></li></ul></div>
      <div><h5>Funciones</h5><ul><li><a href="resumen.html">Plan de estudios</a></li><li><a href="#">Precios</a></li></ul></div>
      <div><h5>Documentación</h5><ul><li><a href="#">Soporte</a></li><li><a href="#">Librerías</a></li></ul></div>
      <div><h5>Recursos</h5><ul><li><a href="#">Ayuda</a></li><li><a href="#">Mi cuenta</a></li></ul></div>
    </div>
    <div class="footer-inferior">
      <div class="footer-legal"><a href="#">Privacidad y Política</a><span>/</span><a href="#">Términos</a></div>
      <div class="footer-redes"><a href="#">f</a><a href="#">𝕏</a><a href="#">gh</a></div>
    </div>
    <p class="footer-copy">&copy; SenaApp 2026. Todos los derechos reservados.</p>
  </div>
</footer>
`;

document.body.insertAdjacentHTML('afterbegin', navbarHTML);
document.body.insertAdjacentHTML('beforeend', footerHTML);

const activePage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
  if (link.getAttribute('href') === activePage) {
    link.style.color = 'var(--azul)';
    link.style.fontWeight = '600';
  }
});

document.getElementById('btn-menu').addEventListener('click', function() {
  document.querySelector('.navbar-nav').classList.toggle('abierto');
});

document.querySelectorAll('.tiene-dropdown > .nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    if (window.innerWidth < 768) {
      e.preventDefault();
      this.parentElement.classList.toggle('abierto');
    }
  });
});