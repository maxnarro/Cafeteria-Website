export default {
  name: 'AboutSection',
  data() {
    return {
      valores: [
        { icono: '🌱', titulo: 'Grano de origen', texto: 'Trabajamos con productores directos para asegurar calidad y trazabilidad.' },
        { icono: '🔥', titulo: 'Tueste artesanal', texto: 'Tostamos en pequeños lotes cada semana para máxima frescura.' },
        { icono: '🤝', titulo: 'Ambiente cercano', texto: 'Un espacio pensado para conversar, trabajar o simplemente descansar.' },
      ],
    };
  },
  template: `
    <section id="nosotros" class="about">
      <div class="container about__grid">
        <div class="about__media" aria-hidden="true">
          <div class="about__media-frame">
            <img
              class="about__media-img"
              src="./src/assets/images/img7.jpg"
              alt="Granos de café recién molidos junto a una taza con arte latte sobre un periódico"
              loading="lazy"
            />
          </div>
        </div>
        <div class="about__text">
          <p class="section-kicker">Nuestra historia</p>
          <h2 class="section-title">Tradición, calidez y buen café</h2>
          <p class="about__paragraph">
            Café Tostado nació de un sueño familiar: crear un lugar donde el aroma
            del café recién tostado se mezclara con la calidez de una charla entre
            amigos. Más de una década después, seguimos fieles a esa idea, cuidando
            cada taza como la primera.
          </p>
          <ul class="about__values">
            <li v-for="valor in valores" :key="valor.titulo" class="about__value">
              <span class="about__value-icon" aria-hidden="true">{{ valor.icono }}</span>
              <div>
                <h3>{{ valor.titulo }}</h3>
                <p>{{ valor.texto }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  `,
};
