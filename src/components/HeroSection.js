export default {
  name: 'HeroSection',
  template: `
    <section id="inicio" class="hero">
      <div class="hero__overlay"></div>
      <div class="container hero__content">
        <p class="hero__kicker">Café de especialidad &middot; Desde 2012</p>
        <h1 class="hero__title">
          Un rincón cálido para <span>tu mejor café</span>
        </h1>
        <p class="hero__subtitle">
          Granos seleccionados, tueste artesanal y repostería casera en un ambiente
          pensado para quedarte un rato más.
        </p>
        <div class="hero__actions">
          <a href="#menu" class="btn btn--primary">Ver el menú</a>
          <a href="#contacto" class="btn btn--ghost">Cómo llegar</a>
        </div>
      </div>
      <div class="hero__scroll" aria-hidden="true">
        <span></span>
      </div>
    </section>
  `,
};
