import Navbar from "@/components/Navbar";
import ProcurementNetworkWrapper from "@/components/ProcurementNetworkWrapper";

const WHATSAPP_NUMBER = "91xxxxxx8557"; // country code + number, no symbols
const PHONE_DISPLAY = "+91 xxxxxx8557";
const EMAIL = "xxxxxxxxxxxxelectron@gmail.com";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Optimal, I'd like to get bulk pricing for my office."
)}`;

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="container hero-grid">

            <div className="hero-content">

              <div className="eyebrow">
                <span className="eyebrow-dot" />
                OFFICE PROCUREMENT · PUNE
              </div>

              <h1>
                The smarter way to procure
                <span> everything your office needs.</span>
              </h1>

              <p className="hero-description">
                Optimal is your one-stop office procurement partner in Pune,
                supplying maintenance-related goods at competitive
                quantity-based prices — ordered over WhatsApp, delivered
                every week, and billed once a month.
              </p>

              <div className="hero-actions">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-primary"
                >
                  Get Bulk Pricing on WhatsApp
                  <span>→</span>
                </a>

                <a href="#services" className="button button-secondary">
                  Explore Services
                </a>
              </div>

              <div className="hero-trust">
                <span>✓ Pune focused</span>
                <span>✓ Weekly delivery</span>
                <span>✓ Ordering over WhatsApp</span>
                <span>✓ One monthly payment</span>
              </div>

            </div>

            <div className="hero-visual">

              <div className="hero-3d-container">
                <ProcurementNetworkWrapper />

                <div className="hero-3d-label hero-3d-label-top">
                  MULTIPLE OFFICES
                </div>

                <div className="hero-3d-label hero-3d-label-bottom">
                  ONE PROCUREMENT NETWORK
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="section services-section">
          <div className="container">
            <div className="section-heading">
              <div className="eyebrow">
                WHAT WE SUPPLY
              </div>

              <h2>
                One supplier for your
                <span> recurring office needs.</span>
              </h2>

              <p>
                From everyday stationery to cleaning, pantry and hygiene
                requirements, Optimal helps Pune businesses simplify
                recurring procurement.
              </p>
            </div>

            <div className="service-grid">
              <ServiceCard
                number="01"
                title="Stationery"
                description="Everyday office stationery and workplace essentials."
              />

              <ServiceCard
                number="02"
                title="Cleaning"
                description="Cleaning and housekeeping supplies for your workplace."
              />

              <ServiceCard
                number="03"
                title="Pantry"
                description="Pantry and employee-use consumables for offices."
              />

              <ServiceCard
                number="04"
                title="Hygiene"
                description="Washroom, hygiene and sanitation essentials."
              />

              <ServiceCard
                number="05"
                title="Maintenance"
                description="Recurring maintenance-related office requirements."
              />

              <ServiceCard
                number="06"
                title="Custom Needs"
                description="Have a recurring requirement? Tell us what you need."
              />
            </div>

            <p className="services-note">
              Our full product catalogue is being finalized, along with
              minimum order quantities for each category. We're happy to
              confirm current availability, pricing and brand options for
              your list on WhatsApp.
            </p>
          </div>
        </section>

        {/* ADVANTAGE */}
        <section id="advantage" className="section advantage-section">
          <div className="container advantage-grid">
            <div>
              <div className="eyebrow">THE OPTIMAL ADVANTAGE</div>

              <h2>
                Multiple offices.
                <span> One procurement network.</span>
              </h2>
            </div>

            <div className="advantage-content">
              <p>
                We supply multiple offices across Pune. By consolidating
                procurement and deliveries, we can create a logistics
                advantage that helps reduce unnecessary delivery costs.
              </p>

              <div className="advantage-flow">
                <div>
                  <strong>01</strong>
                  <span>Multiple Pune offices</span>
                </div>

                <div className="flow-arrow">↓</div>

                <div>
                  <strong>02</strong>
                  <span>Bulk procurement</span>
                </div>

                <div className="flow-arrow">↓</div>

                <div>
                  <strong>03</strong>
                  <span>Consolidated logistics</span>
                </div>

                <div className="flow-arrow">↓</div>

                <div className="flow-result">
                  <strong>04</strong>
                  <span>Competitive pricing</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="section">
          <div className="container">
            <div className="section-heading">
              <div className="eyebrow">HOW ORDERING WORKS</div>

              <h2>
                One WhatsApp message.
                <span> That's the whole order.</span>
              </h2>

              <p>
                No portals, no purchase orders, no chasing multiple
                vendors. Your procurement in-charge sends one list, and the
                rest runs on a weekly rhythm.
              </p>
            </div>

            <div className="steps">
              <Step
                number="01"
                title="Send your list on WhatsApp"
                description="Your in-charge shares the products and quantities needed for the week."
              />
              <Step
                number="02"
                title="We confirm pricing"
                description="We check availability and confirm the order against agreed pricing."
              />
              <Step
                number="03"
                title="Weekly delivery"
                description="Items arrive at your office on a fixed weekly schedule."
              />
              <Step
                number="04"
                title="Signed on delivery"
                description="Your in-charge signs the bill against the items received."
              />
              <Step
                number="05"
                title="One monthly payment"
                description="A single consolidated payment, timed with salary credit."
              />
            </div>
          </div>
        </section>

        {/* PAYMENT */}
        <section id="payment" className="section payment-section">
          <div className="container">
            <div className="section-heading">
              <div className="eyebrow">PAYMENT & BILLING</div>

              <h2>
                Payments that move
                <span> with your office, not against it.</span>
              </h2>

              <p>
                Recurring procurement shouldn't mean recurring, hard-to-track
                expenses. We keep billing simple, predictable, and aligned
                to how your office already runs.
              </p>
            </div>

            <div className="payment-grid">
              <div className="payment-card">
                <span className="card-number">01</span>
                <h3>Weekly, signed deliveries</h3>
                <p>
                  Every delivery is checked against your order and signed
                  by the person in-charge, so there's a clear record of
                  what arrived and when.
                </p>
              </div>

              <div className="payment-card">
                <span className="card-number">02</span>
                <h3>Monthly, salary-credit aligned</h3>
                <p>
                  Signed deliveries through the month are consolidated into
                  one bill, payable when salaries are credited — subject to
                  agreed terms.
                </p>
              </div>
            </div>

            <p className="services-note">
              One monthly payment instead of scattered small purchases
              means your office's maintenance spend is easy to plan for
              and easy to track.
            </p>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section about-section">
          <div className="container about-content">
            <div className="eyebrow">ABOUT OPTIMAL</div>

            <h2>
              Built to make office procurement
              <span> simpler and more efficient.</span>
            </h2>

            <p>
              Optimal is focused on one thing: making recurring office
              procurement easier for businesses in Pune. Instead of managing
              multiple suppliers and unpredictable expenses for everyday
              maintenance-related goods, businesses work with one
              procurement partner, order with a single WhatsApp message, and
              pay once a month.
            </p>

            <p>
              We recommend products from our own range for consistent
              pricing and quality across a wide category spread — but if
              your office prefers a particular brand, we can source it. The
              choice of pricing versus brand sits with your procurement
              in-charge.
            </p>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section contact-section">
          <div className="container contact-card">
            <div>
              <div className="eyebrow">PUNE BUSINESSES</div>

              <h2>
                Ready to simplify
                <span> your procurement?</span>
              </h2>

              <p>
                Send your procurement in-charge's weekly list on WhatsApp and
                ask us about quantity-based pricing and payment terms.
              </p>

              <div className="contact-details">
                <a href={`tel:+${WHATSAPP_NUMBER}`}>{PHONE_DISPLAY}</a>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
            </div>

            <div className="contact-actions">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-light"
              >
                Message us on WhatsApp →
              </a>

              <a href={`mailto:${EMAIL}`} className="button button-outline-light">
                Email us instead
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function ServiceCard({ number, title, description }) {
  return (
    <article className="service-card">
      <span className="card-number">{number}</span>

      <h3>{title}</h3>

      <p>{description}</p>

      <span className="card-arrow">↗</span>
    </article>
  );
}

function Step({ number, title, description }) {
  return (
    <div className="step">
      <span>{number}</span>
      <h3>{title}</h3>
      {description ? <p>{description}</p> : null}
    </div>
  );
}