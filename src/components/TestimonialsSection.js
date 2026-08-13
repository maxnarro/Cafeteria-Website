export default {
  name: 'TestimonialsSection',
  data() {
    return {
      testimonios: [
        {
          nombre: 'Laura M.',
          texto: '"El mejor latte que he probado en la ciudad. El ambiente es acogedor y el personal siempre atento."',
          rol: 'Clienta habitual',
        },
        {
          nombre: 'Diego R.',
          texto: '"Vengo cada semana a trabajar desde aquí. El café es excelente y nunca falta un rincón tranquilo."',
          rol: 'Freelancer',
        },
        {
          nombre: 'Sofía A.',
          texto: '"Los croissants recién horneados son una locura. Se nota el cuidado en cada detalle."',
          rol: 'Clienta',
        },
      ],
    };
  },
  template: `
    <section id="testimonios" class="testimonials">
      <div class="container">
        <p class="section-kicker section-kicker--center section-kicker--light">Lo que dicen</p>
        <h2 class="section-title section-title--center section-title--light">Nuestra comunidad opina</h2>

        <div class="testimonials__grid">
          <article v-for="t in testimonios" :key="t.nombre" class="testimonial-card">
            <span class="testimonial-card__quote" aria-hidden="true">&ldquo;</span>
            <p class="testimonial-card__text">{{ t.texto }}</p>
            <footer class="testimonial-card__footer">
              <span class="testimonial-card__name">{{ t.nombre }}</span>
              <span class="testimonial-card__role">{{ t.rol }}</span>
            </footer>
          </article>
        </div>
      </div>
    </section>
  `,
};
