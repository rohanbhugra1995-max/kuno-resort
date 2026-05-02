const rooms = [
  {
    title: 'Super Deluxe Room',
    image: '/images/super-deluxe.jpg',
    description:
      'Wake up to soothing sounds of nature and panoramic views of the Kuno River, pool, and golden sunsets. Designed with natural textures, warm lighting, and modern comfort.',
  },
  {
    title: 'Pool Cottage',
    image: '/images/pool-cottage.jpg',
    description:
      'A private riverside sanctuary where luxury meets nature, with elegant interiors, peaceful outdoor spaces, and a private pool surrounded by greenery.',
  },
  {
    title: 'River Facing Executive',
    image: '/images/river-executive.jpg',
    description:
      'Modern luxury with natural serenity, spacious interiors, elegant furnishings, soft lighting, and river views that make every stay memorable.',
  },
  {
    title: 'Premium Suite Room',
    image: '/images/premium-suite.jpg',
    description:
      'A spacious, stylish suite with warm interiors and premium amenities for a comfortable and memorable stay at Kuno Jungle Resort.',
  },
  {
    title: 'Twin Double Bed Room',
    image: '/images/twin-double.jpg',
    description:
      'Comfort and simplicity for couples or small families, with modern interiors and the ideal space to unwind after a day of adventure.',
  },
];

const features = [
  'Wi-Fi',
  'Air Conditioner',
  'LED TV',
  'Meeting Facilities',
  'Room Service',
  'River Facing',
  '360 View',
  'Spacious Workstation',
  'Mini Refrigerator',
  'Tea/Coffee Maker',
];

const stats = [
  ['Max. Guests', '2 Adults / 2 Children'],
  ['Bed Type', 'King Size'],
  ['Booking Nights', '1 Min. / 7 Max.'],
  ['Area', '25 sq m'],
];

const destination = 'Jungle Resort Kuno, Gram Bansed, Tehseel Karahal, Sheopur, Madhya Pradesh 473551';

const routes = [
  {
    title: 'From Gwalior',
    path: ['Gwalior', 'Kuno Jungle Resort'],
    href: `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent('Gwalior, Madhya Pradesh')}&destination=${encodeURIComponent(destination)}&travelmode=driving`,
  },
  {
    title: 'From Delhi',
    path: ['Delhi', 'Kuno Jungle Resort'],
    href: `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent('Delhi')}&destination=${encodeURIComponent(destination)}&travelmode=driving`,
  },
  {
    title: 'From Bhopal',
    path: ['Bhopal', 'Kuno Jungle Resort'],
    href: `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent('Bhopal, Madhya Pradesh')}&destination=${encodeURIComponent(destination)}&travelmode=driving`,
  },
];

export default function Home() {
  return (
    <main>
      <nav className="navbar navbar-expand-lg sticky-top resort-nav">
        <div className="container nav-shell">
          <a className="navbar-brand" href="#home">
            Kuno Jungle Resort
          </a>
          <div className="navbar-nav nav-links">
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#rooms">Rooms</a>
            <a className="nav-link" href="#amenities">Amenities</a>
            <a className="nav-link" href="#routes">Routes</a>
            <a className="nav-link" href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-image" />
        <div className="container hero-content">
          <div className="row align-items-end">
            <div className="col-lg-7">
              <p className="eyebrow">Jungle Resort Kuno</p>
              <h1>Kuno Jungle Resort</h1>
              <p className="lead">
                Discover the perfect blend of adventure and relaxation near Kuno National Park.
                Spend your days in nature and unwind by the river in quiet comfort.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <a href="#rooms" className="btn btn-resort">Explore Rooms</a>
                <a href="tel:+919303332928" className="btn btn-outline-light">Call Now</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-paper">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <p className="eyebrow dark">On the banks of the Kuno River</p>
              <h2>Welcome to Kuno Jungle Resort</h2>
              <p>
                Unwind amid Madhya Pradesh's heritage at Jungle Resort Kuno, located on the banks
                of the majestic Kuno River. The resort blends classic architecture and contemporary
                decor with the lush greenery of Kuno National Park.
              </p>
              <p>
                A former MP Tourism rest house, the property features spacious suites, an infinity
                pool facing the river, open lawns, a courtyard, and an on-site restaurant for hearty
                meals anytime.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="photo-stack">
                <img src="/images/pool-river.jpg" alt="Infinity pool facing the Kuno River" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="rooms" className="rooms-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Stay Options</p>
            <h2>Rooms & Cottages</h2>
          </div>
          <div className="row g-4">
            {rooms.map((room) => (
              <div className="col-md-6 col-xl-4" key={room.title}>
                <article className="room-card h-100">
                  <img src={room.image} alt={room.title} />
                  <div className="room-card-body">
                    <h3>{room.title}</h3>
                    <p>{room.description}</p>
                    <div className="room-meta">
                      <span>River Facing</span>
                      <span>King Size</span>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="amenities" className="section-paper amenities-section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5">
              <p className="eyebrow dark">Room Features & Amenities</p>
              <h2>Comfort That Keeps You Close to Nature</h2>
              <p>
                Every stay includes practical comforts for rest, work, and leisure while keeping
                the river and greenery at the center of the experience.
              </p>
            </div>
            <div className="col-lg-7">
              <div className="feature-grid">
                {features.map((feature) => (
                  <span key={feature}>{feature}</span>
                ))}
              </div>
              <div className="row g-3 mt-4">
                {stats.map(([label, value]) => (
                  <div className="col-sm-6" key={label}>
                    <div className="stat-box">
                      <small>{label}</small>
                      <strong>{value}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="routes" className="routes-section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <p className="eyebrow">Map Routes</p>
              <h2>Reach Kuno Jungle Resort</h2>
              <p>
                Open the driving route from Gwalior, Delhi, or Bhopal directly
                in Google Maps and navigate to the resort address.
              </p>
              <div className="route-list">
                {routes.map((route) => (
                  <a className="route-card" href={route.href} target="_blank" rel="noreferrer" key={route.title}>
                    <strong>{route.title}</strong>
                    <span>{route.path.join(' -> ')}</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="col-lg-7">
              <div className="map-frame">
                <iframe
                  title="Kuno Jungle Resort map"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(destination)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <p className="eyebrow">Contact Information</p>
              <h2>Plan Your Stay</h2>
              <div className="contact-list">
                <a href="tel:+919303332928">+91 93033 32928</a>
                <a href="tel:+919343551552">Reservation Team: +91 93435 51552</a>
                <a href="mailto:kunojungleresort@gmail.com">kunojungleresort@gmail.com</a>
                <span>Instagram: kunojungleresort</span>
                <span>Jungle Resort Kuno</span>
                <span>Gram Bansed, Tehseel Karahal, Dist. Sheopur Shivpuri Sheopur Highway, MP 473551</span>
              </div>
            </div>
            <div className="col-lg-6">
              <img className="contact-image" src="/images/contact-pool.jpg" alt="Poolside view at Kuno Jungle Resort" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
