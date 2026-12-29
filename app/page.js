import Image from "next/image";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "Reviews", href: "#reviews" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const projects = [
  {
    number: "01",
    type: "Website · Astrology",
    title: "Himanshu Thapiyal Astrology",
    image: "/projects/astrology-website.png",
    href: "https://himanshuthapliyalastrology.com/",
    alt: "Astrology website homepage with a warm editorial design",
    className: "project-card--primary",
  },
  {
    number: "02",
    type: "Digital product · Reports",
    title: "A personal numerology report",
    image: "/projects/numerology-report.png",
    href: "https://reports.himanshuthapliyalastrology.com/",
    alt: "Numerology report landing page with a dark, gold-accented interface",
    className: "project-card--secondary",
  },
  {
    number: "03",
    type: "Website · Wealth management",
    title: "A clearer way forward",
    image: "/projects/wealth-management.png",
    href: "https://www.geniuswealth.net.in/",
    alt: "Wealth management homepage with investment information and a growth chart",
    className: "project-card--tertiary",
  },
  {
    number: "04",
    type: "Product website · AI tools",
    title: "Orbit — from prompt to prototype",
    image: "/projects/orbit-ai-builder.png",
    href: "https://orbit-agentic-app-builder.vercel.app/",
    alt: "Orbit AI product website with a prompt-to-app builder interface",
    className: "project-card--quaternary",
  },
  {
    number: "05",
    type: "Website · Digital wellness",
    title: "Thearly — support that feels closer",
    image: "/projects/thearly-wellness.png",
    href: "https://thearily-mindcare.onrender.com/",
    alt: "Thearly digital wellness website with a calm blue interface",
    className: "project-card--quinary",
  },
  {
    number: "06",
    type: "Website · Finance and compliance",
    title: "FinBrains — financial clarity",
    image: "/projects/finbrains-advisory.png",
    href: "https://finbrains.in/",
    alt: "FinBrains finance and compliance advisory website",
    className: "project-card--senary",
  },
];

const reviews = [
  {
    name: "Himanshu Thapliyal",
    initials: "HT",
    project: "Himanshu Thapliyal Astrology",
    quote:
      "GrowthGrid took the time to understand my practice before shaping the website. It feels much closer to how I want people to experience my work.",
  },
  {
    name: "Himanshu Thapliyal",
    initials: "HT",
    project: "Numerology report experience",
    quote:
      "The report pages feel clear and easy to follow. The team brought care to the experience, from the first step through to the final details.",
  },
  {
    name: "Deeksha Sharma",
    initials: "DS",
    project: "Genius Wealth",
    quote:
      "They brought a lot of care to our website and helped us present Genius Wealth in a clearer, more confident way.",
  },
  {
    name: "Sahil",
    initials: "S",
    project: "GrowthGrid client",
    quote:
      "The process felt collaborative, and the team turned my ideas into a clean digital experience without losing what made them mine.",
  },
  {
    name: "Sankalp Arora",
    initials: "SA",
    project: "FinBrains",
    quote:
      "The new site gives FinBrains a more considered way to explain what we do. The team stayed attentive through the details and the build.",
  },
];

function ReviewCard({ review }) {
  return (
    <article className="review-card" role="listitem">
      <div className="review-card__topline">
        <span className="review-card__project">{review.project}</span>
        <span className="review-card__draft">Draft</span>
      </div>
      <span className="review-card__quote-mark" aria-hidden="true">
        “
      </span>
      <blockquote>{review.quote}</blockquote>
      <div className="review-card__author">
        <span className="review-card__avatar" aria-hidden="true">
          {review.initials}
        </span>
        <div>
          <p className="review-card__name">{review.name}</p>
          <p className="review-card__role">GrowthGrid client</p>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <video
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="/growthgrid-hero.mp4" type="video/mp4" />
        </video>
        <div className="hero__overlay" aria-hidden="true" />

        <header className="site-header">
          <a className="brand" href="/" aria-label="GrowthGrid home">
            <svg
              className="brand__mark"
              viewBox="0 0 32 32"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="12" height="12" rx="4" />
              <rect x="18" y="2" width="12" height="12" rx="4" />
              <rect x="2" y="18" width="12" height="12" rx="4" />
              <rect x="18" y="18" width="12" height="12" rx="4" />
            </svg>
            <span>growth<span className="brand__light">grid</span></span>
          </a>

          <nav className="site-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a className="header-cta" href="#contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </header>

        <div className="hero__content">
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            Your next chapter starts here
          </p>
          <h1 id="hero-title">
            Take a seat.
            <br />
            <span>Let us handle the rest.</span>
          </h1>
          <p className="hero__description">
            Thoughtful websites, personal brands, and digital marketing —
            everything you need to grow, in one place.
          </p>
          <a className="hero__cta" href="#contact">
            <span>Let&apos;s grow together</span>
            <span className="hero__cta-icon" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>

        <div className="hero__footer" aria-label="Our services">
          <span>Websites with purpose</span>
          <span className="hero__footer-dot" aria-hidden="true" />
          <span>Brands with presence</span>
          <span className="hero__footer-dot" aria-hidden="true" />
          <span>Growth with direction</span>
        </div>

        <a className="scroll-cue" href="#work">
          <span>Scroll to explore</span>
          <span className="scroll-cue__line" aria-hidden="true" />
        </a>
      </section>

      <section className="work-section" id="work" aria-labelledby="work-title">
        <div className="work-section__inner">
          <div className="work-section__intro">
            <div>
              <p className="section-kicker">
                <span>01</span> / Selected work
              </p>
              <h2 id="work-title">
                Good work,
                <br />
                <span>made with intention.</span>
              </h2>
            </div>
            <p className="work-section__description">
              A few digital experiences built to give good ideas a place to
              grow.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article
                className={`project-card ${project.className}`}
                key={project.number}
              >
                <a
                  className="project-card__link"
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="project-card__image">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 60vw"
                    />
                  </div>
                  <div className="project-card__caption">
                    <div>
                      <p className="project-card__type">
                        {project.number} <span>/</span> {project.type}
                      </p>
                      <h3>{project.title}</h3>
                    </div>
                    <span className="project-card__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                </a>
              </article>
            ))}

            <article className="project-card project-card--reserved">
              <div className="project-card__placeholder">
                <span className="project-card__placeholder-mark" aria-hidden="true">
                  +
                </span>
                <p>Space for the next story</p>
                <span>07 / Coming soon</span>
              </div>
              <div className="project-card__caption">
                <div>
                  <p className="project-card__type">Your next project</p>
                  <h3>More good work, soon.</h3>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        className="reviews-section"
        id="reviews"
        aria-labelledby="reviews-title"
      >
        <div className="reviews-section__inner">
          <div className="reviews-section__intro">
            <div>
              <p className="section-kicker">
                <span>02</span> / A few kind words
              </p>
              <h2 id="reviews-title">Good work, in their words.</h2>
            </div>
            <div className="reviews-section__aside">
              <p>Notes from the people we&apos;ve had the pleasure to work with.</p>
              <span>Draft copy · confirm with each client before publishing</span>
            </div>
          </div>

          <div
            className="reviews-rail"
            role="region"
            aria-label="Automatically moving draft client reviews"
            tabIndex={0}
          >
            <div className="reviews-track">
              <div className="reviews-group" role="list">
                {reviews.map((review, index) => (
                  <ReviewCard key={`review-${index}`} review={review} />
                ))}
              </div>
              <div
                className="reviews-group reviews-group--duplicate"
                aria-hidden="true"
              >
                {reviews.map((review, index) => (
                  <ReviewCard key={`review-copy-${index}`} review={review} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="team-section" id="team" aria-labelledby="team-title">
        <div className="team-panel">
          <p className="section-kicker">
            <span>03</span> / The people
          </p>
          <h2 id="team-title">Meet the minds behind the work.</h2>
          <p className="team-panel__intro">
            Good work is personal. Meet the co-founders building GrowthGrid.
          </p>

          <div className="team-roster">
            <article className="founder-card founder-card--harsh">
              <div className="founder-card__portrait">
                <Image
                  src="/team/harsh-joshi.jpg"
                  alt="Portrait of Harsh Joshi, co-founder of GrowthGrid"
                  fill
                  sizes="(max-width: 760px) 80vw, 320px"
                />
              </div>
              <p className="founder-card__role">Co-founder · GrowthGrid</p>
              <h3>Harsh Joshi</h3>
            </article>

            <article className="founder-card founder-card--dhruv">
              <div className="founder-card__portrait">
                <Image
                  src="/team/founder.png"
                  alt="Portrait of Dhruv Sharma, co-founder of GrowthGrid"
                  fill
                  sizes="(max-width: 760px) 80vw, 320px"
                />
              </div>
              <p className="founder-card__role">Co-founder · GrowthGrid</p>
              <h3>Dhruv Sharma</h3>
            </article>

            <article className="founder-card founder-card--deepanshu">
              <div className="founder-card__portrait founder-card__portrait--deepanshu">
                <Image
                  src="/team/deepanshu-sharma.jpeg"
                  alt="Portrait of Deepanshu Sharma, co-founder of GrowthGrid"
                  fill
                  sizes="(max-width: 760px) 80vw, 320px"
                />
              </div>
              <p className="founder-card__role">Co-founder · GrowthGrid</p>
              <h3>Deepanshu Sharma</h3>
            </article>
          </div>
          <div className="team-panel__footer">
            <span>Three co-founders. One shared direction.</span>
            <span>Built together, with intention <span aria-hidden="true">↗</span></span>
          </div>
        </div>
      </section>

      <section
        className="contact-section"
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className="contact-section__inner">
          <div className="contact-section__copy">
            <p className="section-kicker">
              <span>04</span> / Start a conversation
            </p>
            <h2 id="contact-title">
              Let&apos;s get
              <br />
              <span>something moving.</span>
            </h2>
            <p className="contact-section__description">
              Have a project in mind? Tell us what you&apos;re building and
              we&apos;ll take it from there.
            </p>
            <a
              className="contact-email"
              href="mailto:Growthgridwork@gmail.com"
            >
              <span className="contact-email__label">Email us</span>
              <span className="contact-email__address">
                Growthgridwork@gmail.com
              </span>
              <span className="contact-email__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>

          <div className="contact-card">
            <p className="contact-card__eyebrow">Call our team</p>
            <p className="contact-card__note">
              Choose a number and let&apos;s talk through your next move.
            </p>
            <div className="contact-card__numbers">
              <a href="tel:+917683039158" aria-label="Call 76830 39158">
                <span className="contact-card__index">01</span>
                <span className="contact-card__number">76830 39158</span>
                <span className="contact-card__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a href="tel:+918595509094" aria-label="Call 85955 09094">
                <span className="contact-card__index">02</span>
                <span className="contact-card__number">85955 09094</span>
                <span className="contact-card__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
              <a href="tel:+919319469778" aria-label="Call 93194 69778">
                <span className="contact-card__index">03</span>
                <span className="contact-card__number">93194 69778</span>
                <span className="contact-card__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer__bg" aria-hidden="true" />
        <div className="site-footer__hills-fg" aria-hidden="true" />

        <div className="site-footer__inner">
          <div className="site-footer__brand-column">
            <a className="brand site-footer__brand" href="/" aria-label="GrowthGrid home">
              <svg
                className="brand__mark"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="12" height="12" rx="4" />
                <rect x="18" y="2" width="12" height="12" rx="4" />
                <rect x="2" y="18" width="12" height="12" rx="4" />
                <rect x="18" y="18" width="12" height="12" rx="4" />
              </svg>
              <span>growth<span className="brand__light">grid</span></span>
            </a>
            <p>
              Thoughtful digital work for people ready to build what&apos;s
              next.
            </p>
          </div>

          <div className="site-footer__column">
            <h2>Explore</h2>
            <a href="#work">Selected work</a>
            <a href="#reviews">Client notes</a>
            <a href="#team">Our team</a>
          </div>

          <div className="site-footer__column">
            <h2>Get in touch</h2>
            <a href="#contact">Start a project</a>
            <a href="mailto:Growthgridwork@gmail.com">
              Growthgridwork@gmail.com
            </a>
            <a href="tel:+917683039158">76830 39158</a>
          </div>

          <div className="site-footer__column">
            <h2>More ways to reach us</h2>
            <a href="tel:+918595509094">85955 09094</a>
            <a href="tel:+919319469778">93194 69778</a>
            <a href="#contact">Let&apos;s make something good.</a>
          </div>
        </div>

        <p className="site-footer__copyright">
          © {new Date().getFullYear()} GrowthGrid. Built with intention.
        </p>

        <div className="site-footer__landscape" aria-label="GrowthGrid landscape">
          <span aria-hidden="true">growthgrid</span>
        </div>
      </footer>
    </main>
  );
}
