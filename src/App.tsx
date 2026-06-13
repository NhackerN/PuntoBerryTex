import { useState } from 'react'
import heroProduct from './assets/punto-berry-hero.png'
import './App.css'

const whatsappBase = 'https://wa.me/525951221067'
const mapsUrl = 'https://maps.app.goo.gl/w83rK2Xac3aeh7W48'
const instagramUrl = 'https://www.instagram.com/puntoberry_texcoco/'

const whatsappLink = (message?: string) =>
  message ? `${whatsappBase}?text=${encodeURIComponent(message)}` : whatsappBase

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#menu', label: 'Menú' },
  { href: '#crea-tu-berry', label: 'Crea tu Berry' },
  { href: '#sucursales', label: 'Sucursales' },
  { href: '#galeria', label: 'Galería' },
  { href: '#contacto', label: 'Contacto' },
]

const benefits = [
  {
    title: 'Fruta fresca',
    description: 'Seleccionamos fresas, uvas y duraznos con buena textura y sabor.',
    icon: 'berry',
  },
  {
    title: 'Preparado al momento',
    description: 'Cada vaso se arma cuando lo pides para conservar frescura y cremosidad.',
    icon: 'cream',
  },
  {
    title: 'Toppings personalizados',
    description: 'Combina granola, chispas, chocolate, galleta y tus favoritos.',
    icon: 'topping',
  },
  {
    title: 'Ideal para compartir',
    description: 'Opciones individuales y combos para antojos, tardes o reuniones.',
    icon: 'share',
  },
]

const products = [
  {
    name: 'Fresas con crema',
    tag: 'Clásico',
    description: 'Fresas frescas con crema suave, topping dulce y toque de la casa.',
    tone: 'berry',
  },
  {
    name: 'Vasos Berry',
    tag: 'Favorito',
    description: 'Capas de fruta, crema y toppings para un vaso completo y antojable.',
    tone: 'pink',
  },
  {
    name: 'Uvas preparadas',
    tag: 'Fresco',
    description: 'Uvas con crema, salsa dulce y toppings crujientes al gusto.',
    tone: 'green',
  },
  {
    name: 'Duraznos preparados',
    tag: 'Suave',
    description: 'Duraznos jugosos con crema y toppings para un antojo cremoso.',
    tone: 'peach',
  },
  {
    name: 'Mix de frutas',
    tag: 'Personalizable',
    description: 'Tu combinación de fresas, uvas, duraznos y extras favoritos.',
    tone: 'mix',
  },
  {
    name: 'Toppings extra',
    tag: 'A tu gusto',
    description: 'Agrega chocolate, granola, chispas, galleta y más sabores.',
    tone: 'choco',
  },
  {
    name: 'Combos para compartir',
    tag: 'Para todos',
    description: 'Porciones generosas para disfrutar con familia, pareja o amigos.',
    tone: 'combo',
  },
]

const steps = [
  {
    title: 'Elige tu fruta',
    description: 'Fresas, uvas, duraznos o una mezcla de temporada.',
  },
  {
    title: 'Agrega crema o salsa',
    description: 'Elige crema, chocolate u otras opciones dulces.',
  },
  {
    title: 'Escoge tus toppings',
    description: 'Granola, galleta, chispas y detalles crujientes.',
  },
  {
    title: 'Disfrútalo al momento',
    description: 'Lo preparamos fresco para que llegue con la mejor textura.',
  },
]

const galleryItems = [
  { title: 'Fresas con crema', subtitle: 'Capas cremosas', crop: 'gallery-crop-1' },
  { title: 'Mix Berry', subtitle: 'Fruta y color', crop: 'gallery-crop-2' },
  { title: 'Toppings', subtitle: 'Crujiente y dulce', crop: 'gallery-crop-3' },
  { title: 'Especial de la casa', subtitle: 'Hecho al momento', crop: 'gallery-crop-4' },
]

const locations = [
  {
    name: 'Punto Berry Texcoco',
    address: 'Av. Juárez Sur 347, Texcoco',
    detail: 'Sucursal principal para pasar por tu antojo.',
  },
  {
    name: 'Punto Berry Garden',
    address: 'Av. Francisco Sarabia, Texcoco',
    detail: 'Otra opción en Texcoco para disfrutar tu Berry.',
  },
]

const reviews = [
  {
    quote: 'Muy rico y fresco, las fresas están deliciosas.',
    author: 'Mariana G.',
  },
  {
    quote: 'Me encantó que puedes personalizar tus toppings.',
    author: 'Carlos R.',
  },
  {
    quote: 'Excelente opción para un antojo dulce en Texcoco.',
    author: 'Ana L.',
  },
]

const IconMark = ({ type }: { type: string }) => (
  <span className={`icon-mark icon-${type}`} aria-hidden="true">
    <span />
  </span>
)

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <nav className="navbar" aria-label="Navegación principal">
          <a className="brand" href="#inicio" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">
              PB
            </span>
            <span>
              <strong>Punto Berry</strong>
              <small>Texcoco</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <div className={`nav-menu ${isMenuOpen ? 'is-open' : ''}`}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
            <a
              className="nav-cta"
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              Pedir por WhatsApp
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section id="inicio" className="hero-section section-pad">
          <div className="section-inner hero-grid">
            <div className="hero-copy">
              <h1>
                Postres con <span>fresas, toppings</span> y mucho amor
              </h1>
              <p>
                Disfruta vasos de fresas, uvas, duraznos y combinaciones personalizadas
                preparadas al momento en Punto Berry.
              </p>
              <div className="hero-actions" aria-label="Acciones principales">
                <a className="btn btn-primary" href="#menu">
                  Ver menú
                </a>
                <a
                  className="btn btn-secondary"
                  href={whatsappLink('Hola Punto Berry, quiero hacer un pedido')}
                  target="_blank"
                  rel="noreferrer"
                >
                  Pedir por WhatsApp
                </a>
              </div>
            </div>

            <div className="hero-visual" aria-label="Vaso de frutas con crema y toppings">
              <img
                src={heroProduct}
                alt="Vaso de fresas, uvas, duraznos, crema y toppings de Punto Berry"
              />
              <div className="hero-card">
                <strong>Preparado al momento</strong>
                <span>Fruta fresca, crema y toppings a tu gusto.</span>
              </div>
              <span className="decor-dot decor-dot-one" aria-hidden="true" />
              <span className="decor-dot decor-dot-two" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="benefits-section" aria-label="Beneficios">
          <div className="section-inner benefits-grid">
            {benefits.map((benefit) => (
              <article className="benefit-card" key={benefit.title}>
                <IconMark type={benefit.icon} />
                <h2>{benefit.title}</h2>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="menu" className="section-pad menu-section">
          <div className="section-inner">
            <div className="section-heading">
              <span className="section-kicker">Nuestro menú</span>
              <h2>Combinaciones para cada antojo</h2>
              <p>Elige tu favorito y pídenos por WhatsApp para prepararlo a tu gusto.</p>
            </div>

            <div className="products-grid">
              {products.map((product) => (
                <article className={`product-card tone-${product.tone}`} key={product.name}>
                  <div className="product-visual" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="product-copy">
                    <span className="product-tag">{product.tag}</span>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <a
                      className="product-link"
                      href={whatsappLink(`Hola Punto Berry, quiero pedir ${product.name}`)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Pedir este
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="crea-tu-berry" className="section-pad build-section">
          <div className="section-inner">
            <div className="section-heading">
              <span className="section-kicker">Crea tu Berry</span>
              <h2>Tu postre, tu combinación</h2>
              <p>Un flujo simple para armar el vaso dulce que se te antoja.</p>
            </div>

            <div className="steps-grid">
              {steps.map((step, index) => (
                <article className="step-card" key={step.title}>
                  <span className="step-number">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="galeria" className="section-pad gallery-section">
          <div className="section-inner">
            <div className="section-heading">
              <span className="section-kicker">Galería</span>
              <h2>Momentos dulces que enamoran</h2>
              <p>Espacios listos para reemplazar con fotos reales de tus productos.</p>
            </div>

            <div className="gallery-grid">
              {galleryItems.map((item) => (
                <article className="gallery-card" key={item.title}>
                  <img
                    className={item.crop}
                    src={heroProduct}
                    alt={`Referencia visual para ${item.title} de Punto Berry`}
                  />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.subtitle}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="sucursales" className="section-pad locations-section">
          <div className="section-inner">
            <div className="section-heading">
              <span className="section-kicker">Sucursales</span>
              <h2>Visítanos en Texcoco</h2>
              <p>Elige la ubicación que te quede mejor y prepara tu pedido por WhatsApp.</p>
            </div>

            <div className="locations-grid">
              {locations.map((location) => (
                <article className="location-card" key={location.name}>
                  <div className="location-map" aria-hidden="true">
                    <span />
                    <span />
                  </div>
                  <div className="location-copy">
                    <h3>{location.name}</h3>
                    <p className="location-address">{location.address}</p>
                    <p>{location.detail}</p>
                    <div className="location-actions">
                      <a className="btn btn-map" href={mapsUrl} target="_blank" rel="noreferrer">
                        Abrir en Google Maps
                      </a>
                      <a
                        className="btn btn-primary"
                        href={whatsappLink('Hola Punto Berry, quiero pedir y confirmar sucursal')}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Pedir por WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-pad trust-section" aria-labelledby="trust-title">
          <div className="section-inner trust-grid">
            <div className="trust-copy">
              <span className="section-kicker">Confianza</span>
              <h2 id="trust-title">Lo que dicen de nosotros</h2>
              <p>Comentarios sencillos de clientes que buscan frescura y buen sabor.</p>
            </div>

            <div className="reviews-grid">
              {reviews.map((review) => (
                <article className="review-card" key={review.author}>
                  <div className="stars" aria-label="5 de 5 estrellas">
                    ★★★★★
                  </div>
                  <p>“{review.quote}”</p>
                  <strong>{review.author}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="section-pad contact-section">
          <div className="section-inner contact-grid">
            <div className="contact-panel">
              <span className="section-kicker">Contacto</span>
              <h2>¿Antojo de algo dulce?</h2>
              <p>
                Escríbenos por WhatsApp, síguenos en Instagram o visítanos en Av. Juárez
                Sur 347, Texcoco.
              </p>

              <div className="contact-list">
                <a href={whatsappLink()} target="_blank" rel="noreferrer">
                  <span>WhatsApp</span>
                  <strong>595 122 1067</strong>
                </a>
                <a href={instagramUrl} target="_blank" rel="noreferrer">
                  <span>Instagram</span>
                  <strong>@puntoberry_texcoco</strong>
                </a>
                <a href={mapsUrl} target="_blank" rel="noreferrer">
                  <span>Dirección</span>
                  <strong>Av. Juárez Sur 347, Texcoco</strong>
                </a>
              </div>

              <div className="contact-actions">
                <a
                  className="btn btn-primary btn-large"
                  href={whatsappLink('Hola Punto Berry, quiero pedir un postre')}
                  target="_blank"
                  rel="noreferrer"
                >
                  Pedir por WhatsApp
                </a>
                <a className="btn btn-instagram" href={instagramUrl} target="_blank" rel="noreferrer">
                  Ver Instagram
                </a>
              </div>
            </div>

            <div className="map-placeholder" aria-label="Espacio para mapa de Punto Berry Texcoco">
              <div className="map-pin" aria-hidden="true" />
              <div>
                <strong>Punto Berry Texcoco</strong>
                <span>Av. Juárez Sur 347</span>
              </div>
              <a href={mapsUrl} target="_blank" rel="noreferrer">
                Abrir mapa
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-inner footer-grid">
          <div>
            <a className="brand footer-brand" href="#inicio">
              <span className="brand-mark" aria-hidden="true">
                PB
              </span>
              <span>
                <strong>Punto Berry</strong>
                <small>Texcoco</small>
              </span>
            </a>
            <p>Postres frescos, dulces y preparados con amor.</p>
          </div>

          <div className="footer-links" aria-label="Links rápidos">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Punto Berry Texcoco. Todos los derechos reservados.</span>
        </div>
      </footer>
    </div>
  )
}

export default App
