export default {
  name: 'ContactSection',
  data() {
    return {
      form: { nombre: '', email: '', mensaje: '' },
      enviado: false,
      horario: [
        { dia: 'Lunes a Viernes', horas: '7:00 – 20:00' },
        { dia: 'Sábado', horas: '8:00 – 21:00' },
        { dia: 'Domingo', horas: '8:00 – 18:00' },
      ],
    };
  },
  methods: {
    enviarFormulario() {
      this.enviado = true;
      this.form = { nombre: '', email: '', mensaje: '' };
      setTimeout(() => {
        this.enviado = false;
      }, 4000);
    },
  },
  template: `
    <section id="contacto" class="contact">
      <div class="container contact__grid">
        <div class="contact__info">
          <p class="section-kicker">Visítanos</p>
          <h2 class="section-title">Contacto y horario</h2>

          <ul class="contact__list">
            <li><span aria-hidden="true">📍</span> Calle del Aroma 123, Ciudad</li>
            <li><span aria-hidden="true">📞</span> +34 600 123 456</li>
            <li><span aria-hidden="true">✉️</span> hola@cafetostado.com</li>
          </ul>

          <table class="contact__schedule">
            <tbody>
              <tr v-for="h in horario" :key="h.dia">
                <td>{{ h.dia }}</td>
                <td>{{ h.horas }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <form class="contact__form" @submit.prevent="enviarFormulario">
          <h3 class="contact__form-title">Escríbenos</h3>

          <label class="field">
            <span>Nombre</span>
            <input type="text" v-model="form.nombre" required placeholder="Tu nombre" />
          </label>

          <label class="field">
            <span>Correo</span>
            <input type="email" v-model="form.email" required placeholder="tucorreo@ejemplo.com" />
          </label>

          <label class="field">
            <span>Mensaje</span>
            <textarea v-model="form.mensaje" required rows="4" placeholder="¿En qué podemos ayudarte?"></textarea>
          </label>

          <button type="submit" class="btn btn--primary btn--block">Enviar mensaje</button>

          <p v-if="enviado" class="contact__success" role="status">
            ¡Gracias! Te responderemos muy pronto.
          </p>
        </form>
      </div>
    </section>
  `,
};
