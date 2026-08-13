export default {
  name: 'AppHeader',
  data() {
    return {
      menuAbierto: false,
      scrolled: false,
      enlaces: [
        { href: '#inicio', texto: 'Inicio' },
        { href: '#nosotros', texto: 'Nosotros' },
        { href: '#menu', texto: 'Menú' },
        { href: '#testimonios', texto: 'Testimonios' },
        { href: '#contacto', texto: 'Contacto' },
      ],
    };
  },
  mounted() {
    this._onScroll = () => {
      this.scrolled = window.scrollY > 12;
    };
    window.addEventListener('scroll', this._onScroll);
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this._onScroll);
  },
  methods: {
    cerrarMenu() {
      this.menuAbierto = false;
    },
  },
  template: `
    <header class="site-header" :class="{ 'site-header--scrolled': scrolled }">
      <div class="container site-header__inner">
        <a href="#inicio" class="brand" @click="cerrarMenu">
          <span class="brand__icon" aria-hidden="true">☕</span>
          <span class="brand__text">Café Tostado</span>
        </a>

        <nav class="nav-desktop" aria-label="Navegación principal">
          <a v-for="enlace in enlaces" :key="enlace.href" :href="enlace.href" class="nav-link">
            {{ enlace.texto }}
          </a>
        </nav>

        <button
          class="nav-toggle"
          :class="{ 'nav-toggle--open': menuAbierto }"
          @click="menuAbierto = !menuAbierto"
          :aria-expanded="menuAbierto"
          aria-label="Abrir menú de navegación"
        >
          <span></span><span></span><span></span>
        </button>
      </div>

      <transition name="slide-fade">
        <nav v-if="menuAbierto" class="nav-mobile" aria-label="Navegación móvil">
          <a v-for="enlace in enlaces" :key="enlace.href" :href="enlace.href" class="nav-mobile__link" @click="cerrarMenu">
            {{ enlace.texto }}
          </a>
        </nav>
      </transition>
    </header>
  `,
};
