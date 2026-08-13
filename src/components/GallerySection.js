export default {
  name: 'GallerySection',
  data() {
    return {
      fotos: [
        { src: './src/assets/images/img1.jpg', alt: 'Taza de café negro vista desde arriba sobre una mesa de madera' },
        { src: './src/assets/images/img3.jpg', alt: 'Arte latte en forma de corazón sobre un capuchino' },
        { src: './src/assets/images/img6.jpg', alt: 'Café con arte latte servido en una mesa de madera al aire libre' },
      ],
    };
  },
  template: `
    <section id="galeria" class="gallery">
      <div class="container">
        <p class="section-kicker section-kicker--center">Instantes</p>
        <h2 class="section-title section-title--center">Nuestro rincón</h2>

        <div class="gallery__grid">
          <figure v-for="(foto, i) in fotos" :key="foto.src" class="gallery__item" :class="'gallery__item--' + i">
            <img :src="foto.src" :alt="foto.alt" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  `,
};
