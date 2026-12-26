import Image from "next/image";
import { OrderForm } from "@/components/OrderForm";
import { Photo } from "@/components/Photo";
import { BAKERS, BAKERY, BAKES, HOURS, OPENING_HOURS, ORDER_STEPS } from "@/lib/bakery";
import { LOGOS } from "@/lib/logos";
import { PHOTOS } from "@/lib/photos";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <p className="demo-banner">Portfolio sample: an invented business, made by jdcreative.studiodesign</p>

      <header className="container site-header">
        <a href="#main" className="brand" aria-label={`${BAKERY.name}, back to the top`}>
          <Image src={LOGOS.icon.src} alt="" width={56} height={56} className="brand-icon" />
          <Image
            src={LOGOS.wordmark.src}
            alt={LOGOS.wordmark.alt}
            width={LOGOS.wordmark.width}
            height={LOGOS.wordmark.height}
            className="brand-wordmark"
          />
        </a>
        <nav aria-label="Main">
          <a href="#bakes">Today&apos;s bakes</a>
          <a href="#story">Our story</a>
          <a href="#bakers">Bakers</a>
          <a href="#order" className="button button-primary button-small">
            Order ahead
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="container hero" aria-labelledby="hero-title">
          <div className="hero-text">
            <p className="eyebrow">Open Wednesday to Sunday, 7:00 to 15:00</p>
            <h1 id="hero-title">Baked this morning, gone by this afternoon.</h1>
            <p className="lead">
              Sourdough, pastries and cakes made by hand in small batches. Order ahead and we&apos;ll keep yours aside.
            </p>
            <div className="actions">
              <a href="#order" className="button button-primary">
                Order ahead
              </a>
              <a href="#bakes" className="button button-outline">
                See today&apos;s bakes
              </a>
            </div>
          </div>
          <div className="hero-media">
            <Photo photo={PHOTOS["bakery-hero"]} sizes="(max-width: 760px) 300px, (max-width: 1100px) 45vw, 500px" className="hero-photo" eager />
            <Image src={LOGOS.stampReversed.src} alt="" width={170} height={170} className="hero-seal" />
          </div>
        </section>

        <section id="bakes" className="bakes" aria-labelledby="bakes-title">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">Fresh every morning</p>
                <h2 id="bakes-title">Today&apos;s bakes</h2>
              </div>
              <p className="muted">We bake a little of everything, every morning, and stop when it&apos;s gone.</p>
            </div>
            <ul className="bake-grid" aria-label="Today's bakes">
              {BAKES.map((bake) => (
                <li key={bake.id} className="card">
                  <Photo
                    photo={PHOTOS[bake.photo]}
                    sizes="(max-width: 760px) 50vw, (max-width: 1200px) 25vw, 270px"
                    className="card-photo"
                  />
                  <div className="card-body">
                    <h3>{bake.name}</h3>
                    <p className="muted">{bake.description}</p>
                    <p className="price">{bake.price}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="story" className="story" aria-labelledby="story-title">
          <div className="container story-grid">
            <Photo photo={PHOTOS["bakery-story"]} sizes="(max-width: 760px) 100vw, 600px" className="story-photo" />
            <div className="story-text">
              <p className="eyebrow">Our story</p>
              <h2 id="story-title">Small batches, on purpose</h2>
              <p>
                We bake a little of everything, every morning, and stop when it&apos;s gone. That keeps it fresh and
                means nothing sits on a shelf overnight.
              </p>
              <a href="#order" className="button button-light">
                Order ahead
              </a>
            </div>
          </div>
        </section>

        <section id="bakers" className="bakers" aria-labelledby="bakers-title">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="eyebrow">The bakers</p>
                <h2 id="bakers-title">Who&apos;s in the kitchen</h2>
              </div>
              <p className="muted">Two bakers: one on bread, one on pastry.</p>
            </div>
            <ul className="people" aria-label="The bakers">
              {BAKERS.map((baker) => (
                <li key={baker.name} className="person">
                  <Photo photo={PHOTOS[baker.photo]} sizes="(max-width: 760px) 120px, 240px" className="person-photo" />
                  <div>
                    <h3>{baker.name}</h3>
                    <p className="role">{baker.role}</p>
                    <p className="muted">{baker.about}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="steps" aria-labelledby="steps-title">
          <div className="container">
            <h2 id="steps-title">Ordering ahead is easy</h2>
            <ol className="step-list">
              {ORDER_STEPS.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="order" className="order-section" aria-labelledby="order-title">
          <div className="container">
            <div className="order-card">
              <Photo photo={PHOTOS["order-parcel"]} sizes="(max-width: 1100px) 100vw, 520px" className="order-photo" />
              <div className="order-panel">
                <p className="eyebrow">Order ahead</p>
                <h2 id="order-title">Keep yours aside</h2>
                <p className="muted">
                  Tell us what you&apos;d like and when you&apos;ll pick it up, up to {BAKERY.orderWindowDays} days
                  ahead. Pay when you collect.
                </p>
                <dl className="hours">
                  {OPENING_HOURS.map((row) => (
                    <div key={row.days}>
                      <dt>{row.days}</dt>
                      <dd>{row.time}</dd>
                    </div>
                  ))}
                </dl>
                <OrderForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <Image
              src={LOGOS.stampReversed.src}
              alt={LOGOS.stampReversed.alt}
              width={150}
              height={150}
              className="footer-logo"
            />
            <div>
              <h2 className="footer-heading">Find us</h2>
              {BAKERY.address.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div>
              <h2 className="footer-heading">Hours</h2>
              {HOURS.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="map" aria-hidden="true">
              <i className="road road-a" />
              <i className="road road-b" />
              <i className="road road-c" />
              <i className="road road-d" />
              <b className="pin" />
            </div>
          </div>
          <div className="footer-base">
            <p>{BAKERY.name}</p>
            <ul className="social" aria-label="Social media (demo links)">
              <li>
                <a href="#main">Instagram</a>
              </li>
              <li>
                <a href="#main">Facebook</a>
              </li>
            </ul>
            <p>Demo site by jdcreative.studiodesign</p>
          </div>
        </div>
      </footer>

      <div className="order-bar">
        <a href="#order" className="button button-primary">
          Order ahead
        </a>
      </div>
    </>
  );
}
