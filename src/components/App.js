import AppHeader from './AppHeader.js';
import HeroSection from './HeroSection.js';
import AboutSection from './AboutSection.js';
import GallerySection from './GallerySection.js';
import MenuSection from './MenuSection.js';
import TestimonialsSection from './TestimonialsSection.js';
import ContactSection from './ContactSection.js';
import AppFooter from './AppFooter.js';

export default {
  name: 'App',
  components: {
    AppHeader,
    HeroSection,
    AboutSection,
    GallerySection,
    MenuSection,
    TestimonialsSection,
    ContactSection,
    AppFooter,
  },
  template: `
    <app-header />
    <main>
      <hero-section />
      <about-section />
      <gallery-section />
      <menu-section />
      <testimonials-section />
      <contact-section />
    </main>
    <app-footer />
  `,
};
