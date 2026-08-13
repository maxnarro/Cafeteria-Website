export default {
  name: 'AppFooter',
  data() {
    return {
      anio: new Date().getFullYear(),
      redes: [
        { nombre: 'Instagram', icono: '📷', href: '#' },
        { nombre: 'Facebook', icono: '📘', href: '#' },
        { nombre: 'TikTok', icono: '🎵', href: '#' },
      ],
    };
  },
  template: `
    <footer class="site-footer">
      <div class="container site-footer__inner">
        <div class="brand brand--footer">
          <span class="brand__icon" aria-hidden="true">☕</span>
          <span class="brand__text">Café Tostado</span>
        </div>

        <p class="site-footer__tagline">Calidez en cada taza, desde 2012.</p>

        <div class="site-footer__social">
          <a v-for="r in redes" :key="r.nombre" :href="r.href" class="site-footer__social-link" :aria-label="r.nombre">
            <span aria-hidden="true">{{ r.icono }}</span>
          </a>
        </div>

        <p class="site-footer__copy">&copy; {{ anio }} Café Tostado. Todos los derechos reservados.</p>
      </div>
    </footer>
  `,
};
