export default {
  name: 'MenuItem',
  props: {
    item: { type: Object, required: true },
  },
  template: `
    <li class="menu-item">
      <div class="menu-item__header">
        <h3 class="menu-item__name">
          {{ item.nombre }}
          <span v-if="item.etiqueta" class="menu-item__tag">{{ item.etiqueta }}</span>
        </h3>
        <span class="menu-item__dots" aria-hidden="true"></span>
        <span class="menu-item__price">{{ item.precio.toFixed(2) }}€</span>
      </div>
      <p class="menu-item__desc">{{ item.descripcion }}</p>
    </li>
  `,
};
