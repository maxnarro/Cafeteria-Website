import { categorias } from '../data/menu.js';
import MenuItem from './MenuItem.js';

export default {
  name: 'MenuSection',
  components: { MenuItem },
  data() {
    return {
      categorias,
      categoriaActiva: categorias[0].id,
    };
  },
  computed: {
    categoriaSeleccionada() {
      return this.categorias.find((c) => c.id === this.categoriaActiva) || this.categorias[0];
    },
  },
  template: `
    <section id="menu" class="menu-section">
      <div class="container">
        <p class="section-kicker section-kicker--center">Nuestra carta</p>
        <h2 class="section-title section-title--center">Menú</h2>
        <p class="section-lead">
          Elaborado a diario con ingredientes frescos y mucho cariño.
        </p>

        <div class="menu-tabs" role="tablist" aria-label="Categorías del menú">
          <button
            v-for="cat in categorias"
            :key="cat.id"
            class="menu-tab"
            :class="{ 'menu-tab--active': categoriaActiva === cat.id }"
            role="tab"
            :aria-selected="categoriaActiva === cat.id"
            @click="categoriaActiva = cat.id"
          >
            <span aria-hidden="true">{{ cat.icono }}</span>
            {{ cat.nombre }}
          </button>
        </div>

        <transition name="fade" mode="out-in">
          <ul class="menu-list" :key="categoriaSeleccionada.id" role="tabpanel">
            <menu-item v-for="item in categoriaSeleccionada.items" :key="item.nombre" :item="item" />
          </ul>
        </transition>
      </div>
    </section>
  `,
};
