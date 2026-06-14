import { useMemo, useState } from 'react'
import heroProduct from './assets/punto-berry-hero-real.jpg'
import puntoBerryLogo from './assets/punto-berry-logo.png'
import charolaBerryImg from './assets/products/charola-berry.jpg'
import crepaHeladoImg from './assets/products/crepa-helado.jpg'
import crepaKinderBuenoImg from './assets/products/crepa-kinder-bueno.jpg'
import crepaMagnumImg from './assets/products/crepa-magnum.jpg'
import frappeEspecialImg from './assets/products/frappe-especial.jpg'
import fresaCremaGrandeImg from './assets/products/fresa-crema-grande.jpg'
import fresasColombianasImg from './assets/products/fresas-colombianas.jpg'
import fresasCremaChicasImg from './assets/products/fresas-crema-chicas.jpg'
import fresasLondresImg from './assets/products/fresas-londres.jpg'
import fresasLotusChicasImg from './assets/products/fresas-lotus-chicas.jpg'
import fresasLotusGrandesImg from './assets/products/fresas-lotus-grandes.jpg'
import fresasNutellaImg from './assets/products/fresas-nutella.jpg'
import icedCoffeeBaileysImg from './assets/products/iced-coffee-baileys.jpg'
import kittyFresasImg from './assets/products/kitty-fresas.jpg'
import malteadaFresaImg from './assets/products/malteada-fresa.jpg'
import toppingExtraImg from './assets/products/topping-extra.jpg'
import toppingPremiumExtraImg from './assets/products/topping-premium-extra.jpg'
import vasoNutellaImg from './assets/products/vaso-nutella.jpg'
import './App.css'

type Product = {
  name: string
  price: number
  tag: string
  category: string
  description: string
  tone: string
  image: string
}

type DeliveryZone = {
  price: number | 'varios'
  label: string
  zones: string[]
}

const whatsappBase = 'https://wa.me/525951221067'
const texcocoMapsUrl = 'https://maps.app.goo.gl/w83rK2Xac3aeh7W48'
const gardenMapsUrl = 'https://maps.app.goo.gl/VhywZb2azUeBFef49'
const instagramUrl = 'https://www.instagram.com/puntoberry_texcoco/'

const whatsappLink = (message?: string) =>
  message ? `${whatsappBase}?text=${encodeURIComponent(message)}` : whatsappBase

const money = (amount: number) =>
  new Intl.NumberFormat('es-MX', {
    currency: 'MXN',
    maximumFractionDigits: 0,
    style: 'currency',
  }).format(amount)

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
    title: 'Domicilio al ordenar',
    description: 'Elige tu zona en el formulario y el costo extra se agrega al mensaje.',
    icon: 'share',
  },
]

const products: Product[] = [
  {
    name: 'Charola Berry',
    price: 190,
    tag: 'Para compartir',
    category: 'Especiales',
    description: 'Combinación de fresas y uvas bañadas con chocolate y toppings.',
    tone: 'combo',
    image: charolaBerryImg,
  },
  {
    name: 'Fresas especiales de Nutella 397 ml',
    price: 100,
    tag: 'Nutella',
    category: 'Fresas',
    description: 'Vaso bañado en Nutella, acompañado de fresas y toppings dulces.',
    tone: 'choco',
    image: fresasNutellaImg,
  },
  {
    name: 'Fresas especiales de Nutella 500 ml',
    price: 125,
    tag: 'Grande',
    category: 'Fresas',
    description: 'Versión grande con Nutella, fresas y toppings preparados al momento.',
    tone: 'choco',
    image: fresasNutellaImg,
  },
  {
    name: 'Fresas Londres 397 ml',
    price: 100,
    tag: 'Chocolate',
    category: 'Fresas',
    description: 'Fresas bañadas en chocolate con presentación estilo Londres.',
    tone: 'berry',
    image: fresasLondresImg,
  },
  {
    name: 'Fresas Londres 500 ml',
    price: 125,
    tag: 'Grande',
    category: 'Fresas',
    description: 'Fresas bañadas en chocolate en porción grande de 500 ml.',
    tone: 'berry',
    image: fresasLondresImg,
  },
  {
    name: 'Fresas colombianas 397 ml',
    price: 100,
    tag: 'Especial',
    category: 'Fresas',
    description: 'Fresas acompañadas de durazno, almendra y toppings especiales.',
    tone: 'peach',
    image: fresasColombianasImg,
  },
  {
    name: 'Fresas colombianas 500 ml',
    price: 125,
    tag: 'Grande',
    category: 'Fresas',
    description: 'La versión grande de fresas colombianas con fruta y toppings.',
    tone: 'peach',
    image: fresasColombianasImg,
  },
  {
    name: 'Kitty, fresas 397 ml',
    price: 100,
    tag: 'Temático',
    category: 'Fresas',
    description: 'Fresas con coco, chocolate blanco, helado y detalles dulces.',
    tone: 'pink',
    image: kittyFresasImg,
  },
  {
    name: 'Kitty, fresas 500 ml',
    price: 125,
    tag: 'Grande',
    category: 'Fresas',
    description: 'Vaso grande estilo Kitty con fresas, coco y toppings dulces.',
    tone: 'pink',
    image: kittyFresasImg,
  },
  {
    name: 'Fresas con crema chicas 397 ml',
    price: 90,
    tag: 'Clásico',
    category: 'Fresas con crema',
    description: 'Fresas con crema en tamaño chico de 397 ml y topping a elegir.',
    tone: 'berry',
    image: fresasCremaChicasImg,
  },
  {
    name: 'Fresa con crema grandes 500 ml',
    price: 110,
    tag: 'Clásico grande',
    category: 'Fresas con crema',
    description: 'Fresas con crema de 500 ml preparadas con toppings al gusto.',
    tone: 'berry',
    image: fresaCremaGrandeImg,
  },
  {
    name: 'Fresas con crema Lotus chicas 375 ml',
    price: 100,
    tag: 'Lotus',
    category: 'Fresas con crema',
    description: 'Fresa con crema especial, líquido Lotus y toppings crujientes.',
    tone: 'peach',
    image: fresasLotusChicasImg,
  },
  {
    name: 'Fresas con crema Lotus grandes 500 ml',
    price: 125,
    tag: 'Lotus grande',
    category: 'Fresas con crema',
    description: 'Porción grande con crema especial de Lotus y toppings.',
    tone: 'peach',
    image: fresasLotusGrandesImg,
  },
  {
    name: 'Malteada de fresa',
    price: 80,
    tag: 'Bebida',
    category: 'Bebidas',
    description: 'Malteada cremosa de fresa, dulce, fresca y preparada al momento.',
    tone: 'pink',
    image: malteadaFresaImg,
  },
  {
    name: 'Frappé Especial',
    price: 90,
    tag: 'Bebida',
    category: 'Bebidas',
    description: 'Frappé de sabores con textura cremosa y toppings especiales.',
    tone: 'vanilla',
    image: frappeEspecialImg,
  },
  {
    name: 'Iced Coffee Especial de Baileys',
    price: 100,
    tag: 'Café frío',
    category: 'Bebidas',
    description: 'Café helado con toque de Baileys, refrescante y cremoso.',
    tone: 'choco',
    image: icedCoffeeBaileysImg,
  },
  {
    name: 'Crepa Especial Kinder Bueno',
    price: 110,
    tag: 'Crepa',
    category: 'Crepas',
    description: 'Crepa con queso Philadelphia, Nutella y Kinder Bueno.',
    tone: 'combo',
    image: crepaKinderBuenoImg,
  },
  {
    name: 'Crepa Especial Magnum',
    price: 110,
    tag: 'Crepa',
    category: 'Crepas',
    description: 'Crepa con queso Philadelphia, Nutella, Magnum y toppings.',
    tone: 'choco',
    image: crepaMagnumImg,
  },
  {
    name: 'Crepa especial de helado',
    price: 110,
    tag: 'Con helado',
    category: 'Crepas',
    description: 'Crepa con queso Philadelphia, Nutella, fresas y bola de helado.',
    tone: 'pink',
    image: crepaHeladoImg,
  },
  {
    name: 'Topping Extra',
    price: 15,
    tag: 'Extra',
    category: 'Extras',
    description: 'Agrega un topping extra a tu vaso, crepa o postre favorito.',
    tone: 'green',
    image: toppingExtraImg,
  },
  {
    name: 'Topping premium extra',
    price: 25,
    tag: 'Premium',
    category: 'Extras',
    description: 'Kinder Bueno, barrita de Nutella u otro topping premium.',
    tone: 'combo',
    image: toppingPremiumExtraImg,
  },
  {
    name: 'Vaso untado de Nutella',
    price: 25,
    tag: 'Extra',
    category: 'Extras',
    description: 'Puedes acompañar tus fresas con vaso untado de Nutella.',
    tone: 'choco',
    image: vasoNutellaImg,
  },
]

const deliveryZones: DeliveryZone[] = [
  {
    price: 25,
    label: '$25',
    zones: [
      'Las Américas Tex',
      'Colonia Centro Texcoco',
      'Joyas de Santa Ana Tex',
      'San Pedro Tex',
      'Santa Úrsula Tex',
      'Las Vegas Tex',
      'Xolache sección I y II',
      'San Mateo',
      'Joyas de San Mateo',
      'Colonia Centro Tex',
      'Los Ahuehuetes Tex',
      'Palmas Tex',
      'San Juanito Tex',
      'La Conchita Tex',
      'Colonia Zaragoza Tex',
      'Casas Ara Hacienda San Javier',
      'Plaza Gran Patio Texcoco',
      'Santa Cruz de Arriba Tex',
      'Fraccionamiento San Martín',
    ],
  },
  {
    price: 30,
    label: '$30',
    zones: [
      'El Chamizal La Trinidad',
      'Ejidos de Chiconcuac',
      'Ejidos de la Resurrección',
      'San Sebastián',
      'Salitrería',
      'Úrsulo Galván',
      'Texplus',
      'San Pedro Santa Úrsula',
      'La Trinidad Tex',
    ],
  },
  {
    price: 35,
    label: '$35',
    zones: [
      'San Felipe Tex hasta la delegación',
      'Santiaguito Tex',
      'El Batán',
      'San Diego',
      'Ejido de la Resurrección',
      'Chapingo',
      'La Trinidad Axopilco',
      'San Simón',
      'Colonia de los profesores',
      'Ford Zapata',
    ],
  },
  {
    price: 40,
    label: '$40',
    zones: [
      'Tulantongo',
      'El Cooperativo',
      'Circuito Priwer',
      'Jardines de Quinatzin',
      'Tocuila Centro',
      'Boyeros Nezahualcóyotl',
      'Unidad ISSSTE',
      'Bellavista',
      'Colinas de San Diego',
      'Unidad Suteym',
      'Texopa',
      'Chiautla San Francisco',
      'Residencial San Antonio',
      'Santa Cruz de Abajo',
    ],
  },
  {
    price: 45,
    label: '$45',
    zones: [
      'San Mateo Huexotla',
      'Los Reyes San Salvador',
      'Chiautla San Andrés Centro',
      'San Bernardino entrada',
    ],
  },
  {
    price: 50,
    label: '$50',
    zones: [
      'San Luis Huexotla',
      'Lomas de Cocoyoc',
      'San Bernardino Centro',
      'La Magdalena Panoaya',
      'La Pastoría',
      'Huiznahuac',
      'Chiautla Amajac',
      'Pentecostés',
      'Subestación Eléctrica Chapingo',
      'Balneario Las Palapas',
      'CYMIT',
    ],
  },
  {
    price: 60,
    label: '$60',
    zones: [
      'Lomas de Cristo',
      'Chiautla Nonoalco',
      'San Vicente Rivapalacios',
      'Chiconcuac Prepa',
      'Chiconcuac Centro',
      'Zapotlán',
      'Chiconcuac Las Joyas',
      'Chiconcuac San Miguel',
      'Chiconcuac San Pedro',
      'Santa María Nativitas',
    ],
  },
  {
    price: 70,
    label: '$70',
    zones: [
      'Leyes de Reforma',
      'La Purificación',
      'Tolteca',
      'Santa María Chiconcuac',
      'San Pablito Chiconcuac',
      'San Salvador Atenco',
      'Colegio de Postgraduados',
      'Lomas de San Esteban',
      'La Noria',
      'Atenguillo',
      'San Miguel Tlaixpan',
      'Tlaminca',
      'Papalotla',
      'Tequexquinahuac',
      'San Dieguito',
      'Domeq',
    ],
  },
  {
    price: 80,
    label: '$80',
    zones: ['Coatlinchán', 'San Joaquín Coapango', 'Acuexcomac'],
  },
  {
    price: 90,
    label: '$90',
    zones: [
      'Montecillos',
      'Tezoyuca entrada',
      'Cuautlalpan',
      'Jolalpan San Pablo',
      'La Purificación Tepetila',
    ],
  },
  {
    price: 'varios',
    label: 'Varios',
    zones: ['Jolalpan La Conchita $130', 'Tezoyuca Centro $120', 'Tepetlaoxtoc Centro $95'],
  },
]

const steps = [
  {
    title: 'Elige tu fruta',
    description: 'Fresas, uvas, duraznos o una mezcla de temporada.',
  },
  {
    title: 'Agrega crema o salsa',
    description: 'Elige crema, chocolate, Nutella, Lotus o salsas especiales.',
  },
  {
    title: 'Escoge tus toppings',
    description: 'Granola, galleta, chispas y detalles crujientes.',
  },
  {
    title: 'Define entrega',
    description: 'Recoge en sucursal o agrega domicilio según tu zona.',
  },
]

const galleryItems = [
  {
    title: 'Fresas con crema',
    subtitle: 'Capas cremosas',
    crop: 'gallery-crop-1',
    image: fresasCremaChicasImg,
  },
  {
    title: 'Charola Berry',
    subtitle: 'Para compartir',
    crop: 'gallery-crop-2',
    image: charolaBerryImg,
  },
  {
    title: 'Crepas especiales',
    subtitle: 'Nutella y toppings',
    crop: 'gallery-crop-3',
    image: crepaKinderBuenoImg,
  },
  {
    title: 'Bebidas frías',
    subtitle: 'Malteadas y frappés',
    crop: 'gallery-crop-4',
    image: malteadaFresaImg,
  },
]

const locations = [
  {
    name: 'Punto Berry Texcoco',
    address: 'Av. Juárez Sur 347, Texcoco',
    detail: 'Sucursal principal para pasar por tu antojo.',
    mapUrl: texcocoMapsUrl,
  },
  {
    name: 'Punto Berry Garden',
    address: 'Av. Francisco Sarabia, Texcoco',
    detail: 'Otra opción en Texcoco para disfrutar tu Berry.',
    mapUrl: gardenMapsUrl,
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
  const [orderProduct, setOrderProduct] = useState(products[0].name)
  const [orderQuantity, setOrderQuantity] = useState('1')
  const [deliveryType, setDeliveryType] = useState('pickup')
  const [deliveryZone, setDeliveryZone] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [address, setAddress] = useState('')
  const [references, setReferences] = useState('')

  const selectedProduct = products.find((product) => product.name === orderProduct) ?? products[0]
  const selectedZone = deliveryZones.find((zone) => zone.label === deliveryZone)

  const orderMessage = useMemo(() => {
    const deliveryText =
      deliveryType === 'delivery'
        ? [
            `Entrega: domicilio`,
            `Zona/envío: ${selectedZone ? selectedZone.label : 'por confirmar'}`,
            `Dirección exacta: ${address || 'pendiente de escribir'}`,
            references ? `Referencias: ${references}` : '',
          ]
        : ['Entrega: recoger en sucursal']

    return [
      'Hola Punto Berry, quiero hacer un pedido:',
      `Producto: ${orderProduct}`,
      `Cantidad: ${orderQuantity || '1'}`,
      `Precio producto: ${money(selectedProduct.price)}`,
      ...deliveryText,
      customerName ? `Nombre: ${customerName}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  }, [
    address,
    customerName,
    deliveryType,
    orderProduct,
    orderQuantity,
    references,
    selectedProduct.price,
    selectedZone,
  ])

  const closeMenu = () => setIsMenuOpen(false)

  const selectProductForOrder = (productName: string) => {
    setOrderProduct(productName)
    window.setTimeout(() => {
      document.getElementById('pedido')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <nav className="navbar" aria-label="Navegación principal">
          <a className="brand" href="#inicio" onClick={closeMenu}>
            <img className="brand-logo" src={puntoBerryLogo} alt="Logo de Punto Berry Texcoco" />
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
                Disfruta vasos de fresas, uvas, duraznos, crepas, bebidas frías y
                combinaciones personalizadas preparadas al momento en Punto Berry.
              </p>
              <div className="hero-actions" aria-label="Acciones principales">
                <a className="btn btn-primary" href="#menu">
                  Ver menú
                </a>
                <a className="btn btn-secondary" href="#pedido">
                  Armar pedido
                </a>
              </div>
            </div>

            <div className="hero-visual" aria-label="Vaso de fresas preparado al momento">
              <img
                src={heroProduct}
                alt="Vaso de fresas con crema y toppings preparado en Punto Berry"
              />
              <div className="hero-card">
                <strong>Domicilio disponible</strong>
                <span>El envío se agrega como extra según tu zona.</span>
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
              <span className="section-kicker">Catálogo Punto Berry</span>
              <h2>Menú con precios</h2>
              <p>
                Productos tomados de tus capturas, con fotos recortadas y precios listos
                para armar pedido por WhatsApp.
              </p>
            </div>

            <div className="products-grid">
              {products.map((product) => (
                <article className={`product-card tone-${product.tone}`} key={product.name}>
                  <div className="product-visual">
                    <img
                      src={product.image}
                      alt={`Foto de ${product.name} de Punto Berry`}
                      loading="lazy"
                    />
                  </div>
                  <div className="product-copy">
                    <div className="product-meta">
                      <span className="product-tag">{product.tag}</span>
                      <span className="product-price">{money(product.price)}</span>
                    </div>
                    <h3>{product.name}</h3>
                    <span className="product-category">{product.category}</span>
                    <p>{product.description}</p>
                    <button
                      className="product-link"
                      type="button"
                      onClick={() => selectProductForOrder(product.name)}
                    >
                      Agregar al pedido
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="pedido" className="section-pad order-section">
          <div className="section-inner order-grid">
            <div className="order-copy">
              <span className="section-kicker">Pedido</span>
              <h2>Arma tu pedido para WhatsApp</h2>
              <p>
                Selecciona producto, cantidad y si lo quieres a domicilio. Ahí mismo eliges
                tu zona de envío, dirección exacta y referencias.
              </p>
              <div className="order-summary">
                <strong>Producto seleccionado</strong>
                <span>{selectedProduct.name}</span>
                <b>{money(selectedProduct.price)}</b>
              </div>
            </div>

            <form className="order-form" aria-label="Formulario de pedido a Punto Berry">
              <label>
                Producto
                <select value={orderProduct} onChange={(event) => setOrderProduct(event.target.value)}>
                  {products.map((product) => (
                    <option key={product.name} value={product.name}>
                      {product.name} - {money(product.price)}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Cantidad
                <input
                  min="1"
                  type="number"
                  value={orderQuantity}
                  onChange={(event) => setOrderQuantity(event.target.value)}
                />
              </label>

              <label>
                Entrega
                <select value={deliveryType} onChange={(event) => setDeliveryType(event.target.value)}>
                  <option value="pickup">Recoger en sucursal</option>
                  <option value="delivery">Domicilio con costo extra</option>
                </select>
              </label>

              {deliveryType === 'delivery' && (
                <>
                  <label>
                    Zona de envío
                    <select
                      value={deliveryZone}
                      onChange={(event) => setDeliveryZone(event.target.value)}
                    >
                      <option value="">Selecciona tu zona</option>
                      {deliveryZones.map((zone) => (
                        <option key={zone.label} value={zone.label}>
                          {zone.label} - {zone.zones.slice(0, 2).join(', ')}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Dirección exacta
                    <textarea
                      value={address}
                      onChange={(event) => setAddress(event.target.value)}
                      placeholder="Calle, número, colonia, municipio y código postal"
                    />
                  </label>

                  <label>
                    Referencias
                    <textarea
                      value={references}
                      onChange={(event) => setReferences(event.target.value)}
                      placeholder="Color de casa, entre calles, local, portón o indicaciones"
                    />
                  </label>
                </>
              )}

              <label>
                Nombre
                <input
                  type="text"
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                  placeholder="Tu nombre"
                />
              </label>

              <a className="btn btn-primary btn-large" href={whatsappLink(orderMessage)} target="_blank" rel="noreferrer">
                Enviar pedido por WhatsApp
              </a>
              <p className="form-note">
                El total final puede cambiar si agregas extras o si tu zona requiere confirmación.
              </p>
            </form>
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
              <p>Una probadita visual de los favoritos de Punto Berry Texcoco.</p>
            </div>

            <div className="gallery-grid">
              {galleryItems.map((item) => (
                <article className="gallery-card" key={item.title}>
                  <img
                    className={item.crop}
                    src={item.image}
                    alt={`Foto de ${item.title} de Punto Berry`}
                    loading="lazy"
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
                      <a className="btn btn-map" href={location.mapUrl} target="_blank" rel="noreferrer">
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
                <a href={texcocoMapsUrl} target="_blank" rel="noreferrer">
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
              <a href={texcocoMapsUrl} target="_blank" rel="noreferrer">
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
              <img className="brand-logo" src={puntoBerryLogo} alt="Logo de Punto Berry Texcoco" />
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
