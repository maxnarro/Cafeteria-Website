// Datos del menú de la cafetería
export const categorias = [
  {
    id: 'cafes',
    nombre: 'Cafés',
    icono: '☕',
    items: [
      { nombre: 'Espresso', descripcion: 'Extracción intensa de nuestro tueste de la casa.', precio: 2.50 },
      { nombre: 'Americano', descripcion: 'Espresso alargado con agua caliente, suave y aromático.', precio: 2.80 },
      { nombre: 'Capuchino', descripcion: 'Espresso, leche vaporizada y una capa densa de espuma.', precio: 3.30 },
      { nombre: 'Café con Leche', descripcion: 'Espresso doble con leche vaporizada al estilo clásico.', precio: 3.20 },
      { nombre: 'Latte de Caramelo', descripcion: 'Espresso, leche cremosa y jarabe de caramelo artesanal.', precio: 3.80, etiqueta: 'Favorito' },
      { nombre: 'Mocha', descripcion: 'Espresso, chocolate negro y leche vaporizada.', precio: 3.90 },
    ],
  },
  {
    id: 'frias',
    nombre: 'Bebidas Frías',
    icono: '🧊',
    items: [
      { nombre: 'Cold Brew', descripcion: 'Infusión en frío durante 18 horas, suave y de baja acidez.', precio: 3.50 },
      { nombre: 'Frappé de Vainilla', descripcion: 'Café helado batido con vainilla y crema.', precio: 4.20 },
      { nombre: 'Latte Helado', descripcion: 'Espresso sobre hielo con leche fresca.', precio: 3.60 },
      { nombre: 'Té Helado de Durazno', descripcion: 'Infusión de té negro con notas frutales.', precio: 3.00 },
    ],
  },
  {
    id: 'desayunos',
    nombre: 'Desayunos',
    icono: '🍳',
    items: [
      { nombre: 'Tostada de Aguacate', descripcion: 'Pan de masa madre, aguacate, huevo poché y semillas.', precio: 6.50 },
      { nombre: 'Huevos Benedictinos', descripcion: 'Muffin inglés, huevo poché, jamón y salsa holandesa.', precio: 7.20 },
      { nombre: 'Bowl de Avena', descripcion: 'Avena, frutos rojos, miel y nueces tostadas.', precio: 5.40, etiqueta: 'Saludable' },
      { nombre: 'Sandwich de la Casa', descripcion: 'Pan artesanal, jamón serrano, queso brie y arúgula.', precio: 6.90 },
    ],
  },
  {
    id: 'postres',
    nombre: 'Panadería y Postres',
    icono: '🥐',
    items: [
      { nombre: 'Croissant de Mantequilla', descripcion: 'Horneado diario, hojaldrado y dorado.', precio: 2.60 },
      { nombre: 'Cheesecake Marfil', descripcion: 'Tarta de queso clásica con base de galleta.', precio: 4.50 },
      { nombre: 'Brownie de Chocolate', descripcion: 'Chocolate belga negro, textura húmeda y densa.', precio: 3.40, etiqueta: 'Favorito' },
      { nombre: 'Cinnamon Roll', descripcion: 'Rollo de canela glaseado, horneado en casa.', precio: 3.80 },
    ],
  },
];
