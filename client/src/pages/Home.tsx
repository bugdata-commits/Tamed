import { useState, type FormEvent } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Armchair,
  BookOpen,
  Check,
  ChevronRight,
  ClipboardList,
  Compass,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  Menu,
  PenLine,
  Phone,
  Sparkles,
  Truck,
  Wrench,
  X,
} from "lucide-react";

const categories = [
  {
    number: "01",
    title: "Office stationery",
    description: "Pens, paper, filing, desk essentials and the everyday tools that keep teams moving.",
    icon: PenLine,
    tone: "blue",
  },
  {
    number: "02",
    title: "School stationery",
    description: "Reliable supplies for classrooms, learners and the people who help them thrive.",
    icon: BookOpen,
    tone: "lime",
  },
  {
    number: "03",
    title: "Smart furniture",
    description: "Practical desks, seating and clever workspace pieces designed around real use.",
    icon: Armchair,
    tone: "orange",
  },
  {
    number: "04",
    title: "Hardware supplies",
    description: "Useful hardware and site-ready essentials for projects large, small and in-between.",
    icon: Wrench,
    tone: "ink",
  },
  {
    number: "05",
    title: "Workplace solutions",
    description: "A considered mix of products and sourcing support, brought together in one place.",
    icon: Sparkles,
    tone: "violet",
  },
];

const useCases = [
  {
    index: "A",
    eyebrow: "For the desk",
    title: "Set up a better workday.",
    copy: "From first note to final filing, find the details that make a desk feel ready for anything.",
    items: ["Paper & notebooks", "Writing instruments", "Filing & organisation"],
    className: "use-case-blue",
  },
  {
    index: "B",
    eyebrow: "For the classroom",
    title: "Keep learning in motion.",
    copy: "Stock the basics with dependable supplies that show up for learners, teachers and administrators.",
    items: ["Learner stationery", "Teaching materials", "Bulk supply support"],
    className: "use-case-lime",
  },
  {
    index: "C",
    eyebrow: "For the operation",
    title: "Make the practical feel simple.",
    copy: "Tell us what the job needs. We will help you turn a long list into a straightforward next step.",
    items: ["Sourcing support", "Workplace furniture", "Quote-led assistance"],
    className: "use-case-orange",
  },
];

const stats = [
  { value: "2019", label: "established in Bulawayo" },
  { value: "02", label: "city-centre store locations" },
  { value: "01", label: "practical supply partner" },
];

const logoSrc = `${import.meta.env.BASE_URL}tamed-marketers-logo.webp`;
const heroImageSrc = `${import.meta.env.BASE_URL}tamed-marketers-hero.webp`;
const bondPaperImageSrc = `${import.meta.env.BASE_URL}type-a-bond-paper.webp`;
const bondPaperEmailHref = `mailto:thesabambas@gmail.com?subject=${encodeURIComponent("Order enquiry — Type A bond paper")}&body=${encodeURIComponent("Hello Tamed Marketers,\n\nI would like to order Type A bond paper at $4.50 per ream.\nQuantity: \nPickup or delivery: \n\nPlease confirm availability and arrangements.")}`;
const staplerProducts = [
  {
    name: "Deli 20-sheet desk stapler",
    category: "Desktop · 20-sheet capacity",
    price: "$3",
    image: `${import.meta.env.BASE_URL}stapler-deli-20-sheet.webp`,
    alt: "Black Deli desktop stapler with a staple remover and staples.",
    width: 1500,
    height: 1312,
  },
  {
    name: "Heavy-duty long-arm stapler",
    category: "Long-arm design",
    price: "$15",
    image: `${import.meta.env.BASE_URL}stapler-long-arm.webp`,
    alt: "Black long-arm heavy-duty stapler shown in the uploaded product photo.",
    width: 500,
    height: 500,
  },
  {
    name: "140-sheet heavy-duty stapler",
    category: "Heavy duty · 140-sheet capacity",
    price: "$20",
    image: `${import.meta.env.BASE_URL}stapler-heavy-duty-140-sheet.webp`,
    alt: "Black heavy-duty stapler with a visible 140-sheet capacity label.",
    width: 401,
    height: 399,
  },
];
const staplerEmailHref = (name: string, price: string) => `mailto:thesabambas@gmail.com?subject=${encodeURIComponent(`Order enquiry — ${name}`)}&body=${encodeURIComponent(`Hello Tamed Marketers,\n\nI would like to enquire about the ${name} listed at ${price}.\nQuantity: \nPickup or delivery: \n\nPlease confirm availability and arrangements.`)}`;

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`brand ${compact ? "brand-compact" : ""}`} href="#top" aria-label="Tamed Marketers home">
      <span className="brand-logo-wrap"><img src={logoSrc} alt="" /></span>
      <span className="brand-name">
        <strong>TAMED</strong>
        {!compact && <small>MARKETERS</small>}
      </span>
    </a>
  );
}

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`section-label ${light ? "section-label-light" : ""}`}>{children}</p>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Quote enquiry — ${form.get("enquiry") || "general supply"}`;
    const body = [
      `Name: ${form.get("name") || ""}`,
      `Contact: ${form.get("contact") || ""}`,
      `Enquiry: ${form.get("enquiry") || ""}`,
      "",
      `Request details:\n${form.get("details") || ""}`,
    ].join("\n");
    window.location.href = `mailto:thesabambas@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  return (
    <div className="site-shell" id="top">
      <div className="announcement">
        <div className="container announcement-inner">
          <span className="announcement-dot" />
          <span>Bulawayo's practical supply partner</span>
          <span className="announcement-rule" />
          <a href="tel:+263292260327">Call +263 29 226 0327 <ArrowUpRight size={13} /></a>
        </div>
      </div>

      <header className="site-header">
        <div className="container nav-wrap">
          <Logo />
          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
            <button onClick={() => scrollTo("shop")}>Shop</button>
            <button onClick={() => scrollTo("range")}>What we supply</button>
            <button onClick={() => scrollTo("story")}>Our approach</button>
            <button onClick={() => scrollTo("locations")}>Find a store</button>
            <button className="nav-cta" onClick={() => scrollTo("quote")}>Request a quote <ArrowUpRight size={15} /></button>
          </nav>
          <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-stage">
            <img className="hero-image" src={heroImageSrc} alt="A shop worker arranging stationery among shelves of school and office supplies." width={1672} height={941} fetchPriority="high" />
            <div className="hero-image-wash" aria-hidden="true" />
            <div className="container hero-grid">
              <div className="hero-copy">
                <SectionLabel>Office · school · workplace</SectionLabel>
                <h1>The essentials behind <em>your best work.</em></h1>
                <p className="hero-intro">Quality stationery, smart furniture and practical supplies for the people and places that keep Bulawayo moving.</p>
                <div className="hero-actions">
                  <button className="button button-primary" onClick={() => scrollTo("quote")}>Tell us what you need <ArrowUpRight size={17} /></button>
                  <button className="text-link" onClick={() => scrollTo("range")}>Explore the range <ArrowDownRight size={17} /></button>
                </div>
                <div className="hero-proof">
                  <div className="proof-avatars" aria-hidden="true"><span>TM</span><span>BW</span><span>+</span></div>
                  <p><strong>Built for real life.</strong><br />Serving schools, teams and businesses from the heart of Bulawayo.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-marquee" aria-hidden="true">
            <div className="marquee-track"><span>STATIONERY</span><b>✳</b><span>SMART FURNITURE</span><b>✳</b><span>HARDWARE</span><b>✳</b><span>WORKPLACE SOLUTIONS</span><b>✳</b><span>STATIONERY</span><b>✳</b><span>SMART FURNITURE</span><b>✳</b></div>
          </div>
        </section>

        <section className="trust-section">
          <div className="container trust-grid">
            <p className="trust-kicker">Why Tamed</p>
            {stats.map((stat) => <div className="stat" key={stat.value}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
            <p className="trust-note">Small details. <br /><strong>Big difference.</strong></p>
          </div>
        </section>

        <section className="section shop-section" id="shop">
          <div className="container">
            <div className="section-heading shop-heading">
              <div><SectionLabel>Shop / Current listing</SectionLabel><h2>Everyday essentials,<br /><em>priced clearly.</em></h2></div>
              <p>Browse the listed price, then call or email to place an order. We will confirm availability and arrangements with you.</p>
            </div>
            <article className="shop-product">
              <div className="product-image-frame">
                <img src={bondPaperImageSrc} alt="Type A A4 bond paper reams in red and white packaging." width={1024} height={768} loading="lazy" />
              </div>
              <div className="product-details">
                <p className="product-category">Paper · office and school</p>
                <h3>Type A bond paper</h3>
                <p className="product-price"><strong>$4.50</strong><span>per ream</span></p>
                <p className="product-order-note">Call or email to confirm availability and arrange your order.</p>
                <div className="product-service-notes">
                  <p><MapPin size={17} aria-hidden="true" /> Pickup can be arranged at Sterling Plaza or Royal Arcade.</p>
                  <p><Truck size={17} aria-hidden="true" /> Large-order delivery for schools, companies and other organizations is available across Bulawayo.</p>
                </div>
                <div className="product-actions">
                  <a className="button button-primary" href="tel:+263292260327">Call to order <Phone size={16} aria-hidden="true" /></a>
                  <a className="product-email-link" href={bondPaperEmailHref}>Email an order enquiry <ArrowUpRight size={16} aria-hidden="true" /></a>
                </div>
              </div>
            </article>
            <div className="stapler-catalogue">
              <div className="stapler-catalogue-heading">
                <div><SectionLabel>Staplers / Current models</SectionLabel><h3>Staple the task at hand.</h3></div>
                <p>Call or email to place an order. We will confirm availability and pickup or delivery arrangements.</p>
              </div>
              <div className="stapler-grid">
                {staplerProducts.map((product) => (
                  <article className="stapler-card" key={product.name}>
                    <div className="stapler-card-image">
                      <img src={product.image} alt={product.alt} width={product.width} height={product.height} loading="lazy" />
                    </div>
                    <div className="stapler-card-details">
                      <p className="stapler-card-category">{product.category}</p>
                      <h4>{product.name}</h4>
                      <p className="stapler-card-price"><strong>{product.price}</strong><span>each</span></p>
                      <div className="stapler-card-actions">
                        <a className="button button-primary" href="tel:+263292260327">Call to order <Phone size={16} aria-hidden="true" /></a>
                        <a className="product-email-link" href={staplerEmailHref(product.name, product.price)}>Email an order enquiry <ArrowUpRight size={16} aria-hidden="true" /></a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section range-section" id="range">
          <div className="container">
            <div className="section-heading range-heading">
              <div><SectionLabel>01 / The range</SectionLabel><h2>Useful things,<br /><em>thoughtfully chosen.</em></h2></div>
              <p>Whether you are outfitting a classroom, refreshing a desk or sourcing for a bigger operation, start with the category that fits your day.</p>
            </div>
            <div className="category-list">
              {categories.map((category) => {
                const Icon = category.icon;
                return <article className={`category-card category-${category.tone}`} key={category.number}>
                  <span className="category-number">{category.number}</span>
                  <div className="category-icon"><Icon size={26} strokeWidth={1.6} /></div>
                  <div className="category-copy"><h3>{category.title}</h3><p>{category.description}</p></div>
                  <button className="circle-arrow" aria-label={`Learn more about ${category.title}`} onClick={() => scrollTo("quote")}><ArrowUpRight size={18} /></button>
                </article>;
              })}
            </div>
          </div>
        </section>

        <section className="section feature-section">
          <div className="container">
            <div className="feature-intro"><SectionLabel>02 / Made practical</SectionLabel><h2>Good supply is<br /><em>quietly powerful.</em></h2><p>It is there when the lesson starts, when the deadline moves, when the new desk needs to feel like it belongs.</p></div>
            <div className="use-case-grid">
              {useCases.map((useCase) => <article className={`use-case ${useCase.className}`} key={useCase.index}>
                <div className="use-case-top"><span className="use-case-index">{useCase.index}</span><ArrowUpRight size={20} /></div>
                <SectionLabel light>{useCase.eyebrow}</SectionLabel>
                <h3>{useCase.title}</h3><p>{useCase.copy}</p>
                <ul>{useCase.items.map((item) => <li key={item}><Check size={14} /> {item}</li>)}</ul>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section story-section" id="story">
          <div className="container story-grid">
            <div className="story-statement"><SectionLabel>03 / Our approach</SectionLabel><h2>Not just a stationery shop.<br /><em>A useful partner.</em></h2><div className="story-mark">TM<span>+</span></div></div>
            <div className="story-copy"><p className="story-lead">Tamed Marketers is a Bulawayo company built around a simple idea: getting the right things should feel easier.</p><p>We bring office and school stationery, smart furniture, hardware and practical sourcing together so you can spend less time chasing supplies and more time doing the work that matters.</p><p>Our team works with schools, businesses, councils, hospitals and everyday customers — with a local point of view and a straightforward way of helping.</p><button className="text-link" onClick={() => scrollTo("quote")}>Start a conversation <ArrowUpRight size={17} /></button></div>
          </div>
        </section>

        <section className="quote-section" id="quote">
          <div className="container quote-grid">
            <div className="quote-copy"><SectionLabel light>04 / Let's make a list</SectionLabel><h2>Tell us what<br /><em>good work needs.</em></h2><p>Share the essentials, the wish list or the whole project. We will help you take the next practical step.</p><div className="contact-mini"><a href="mailto:thesabambas@gmail.com"><Mail size={16} /> thesabambas@gmail.com</a><a href="tel:+263292260327"><Phone size={16} /> +263 29 226 0327</a></div></div>
            <form className="quote-form" onSubmit={handleSubmit}>
              <div className="form-row"><label>Name<input name="name" placeholder="Your name" required /></label><label>Phone or email<input name="contact" placeholder="How can we reach you?" required /></label></div>
              <label>What are you sourcing?<select name="enquiry" defaultValue=""><option value="" disabled>Select an enquiry type</option><option>Office stationery</option><option>School stationery</option><option>Smart furniture</option><option>Hardware supplies</option><option>Workplace solution</option><option>Something else</option></select></label>
              <label>Tell us a little more<textarea name="details" rows={4} placeholder="Quantities, timing, or the kind of help you need..." /></label>
              <div className="form-footer"><button className="button button-light" type="submit">Send enquiry <ArrowUpRight size={17} /></button><span>We will open your email app with the details ready to send.</span></div>
              {submitted && <p className="form-success"><Check size={15} /> Your email draft is ready — thank you.</p>}
            </form>
          </div>
        </section>

        <section className="section locations-section" id="locations">
          <div className="container">
            <div className="section-heading locations-heading"><div><SectionLabel>05 / Come by</SectionLabel><h2>Two easy stops<br /><em>in the city centre.</em></h2></div><p>Drop in, browse the essentials or come with a list. Both stores put practical supply within reach.</p></div>
            <div className="location-grid">
              <article className="location-card location-primary"><div className="location-map-art"><span className="map-cross cross-one" /><span className="map-cross cross-two" /><span className="map-route route-one" /><span className="map-route route-two" /><span className="map-pin"><MapPin size={22} /></span><span className="map-label">STERLING PLAZA</span></div><div className="location-info"><span className="location-tag">Store 01 / Main stop</span><h3>Sterling Plaza</h3><p>Shop 15, Jason Moyo Street<br />and 8th Avenue, Bulawayo</p><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Shop+15+Sterling+Plaza+Jason+Moyo+Street+Bulawayo" target="_blank" rel="noreferrer">Get directions <ExternalLink size={14} /></a></div></article>
              <article className="location-card location-secondary"><div className="location-info"><span className="location-tag">Store 02 / Also nearby</span><h3>Royal Arcade</h3><p>Shop 3, Fort Street<br />and 9th Avenue, Bulawayo</p><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Royal+Arcade+Fort+Street+Bulawayo" target="_blank" rel="noreferrer">Get directions <ExternalLink size={14} /></a></div><div className="location-badge"><Compass size={28} /><span>Find<br />your way</span></div></article>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main"><Logo compact /><div className="footer-statement"><span>For the work ahead.</span><strong>Made practical.</strong></div><div className="footer-links"><a href="mailto:thesabambas@gmail.com"><Mail size={15} /> Email us</a><a href="https://www.facebook.com/tamedmarketers/" target="_blank" rel="noreferrer"><Instagram size={15} /> Follow along</a></div></div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Tamed Marketers (Private) Limited</span><span>Bulawayo, Zimbabwe</span><a href="#top">Back to top <ChevronRight size={14} /></a></div>
      </footer>
    </div>
  );
}
