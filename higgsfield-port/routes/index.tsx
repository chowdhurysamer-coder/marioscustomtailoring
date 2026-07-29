import { createFileRoute, Link } from "@tanstack/react-router";

import {
  SiteNav,
  SiteFooter,
  PhotoSlot,
  HoursTable,
  Timeline,
  PHONE_TEL,
  PHONE_NBSP,
} from "../components/site/site";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <header className="hero">
          <div className="wrap">
            <div>
              <h1>
                <span className="hang">Hems to wedding gowns,</span> altered by hand.
              </h1>
              <p className="rita-line">
                Mario’s Custom Tailoring is the alterations shop on Green Street in Huntington
                Village — the one where you ask for Rita.
              </p>
              <div className="hero-actions">
                <a className="btn" href={PHONE_TEL}>
                  Call the shop
                </a>
                <a href={PHONE_TEL}>{PHONE_NBSP}</a>
              </div>
              <p className="hero-hours small">Weekdays 9–4 · Saturday 9–3 · Closed Sunday</p>
            </div>
            <PhotoSlot label="CLIENT PHOTO — work in progress on a dress form — portrait — 4:5" ratio="45" />
          </div>
        </header>

        <section className="services" aria-labelledby="services-h">
          <div className="wrap">
            <h2 className="tick" id="services-h">
              What she handles
            </h2>
            <div className="services-cols">
              <div>
                <h3>Every day</h3>
                <ul className="service-list">
                  <li>
                    <span className="garment">Trousers &amp; jeans</span>
                    <span className="note">Hems, tapering, waists in or out</span>
                  </li>
                  <li>
                    <span className="garment">Skirts &amp; dresses</span>
                    <span className="note">Hems, taking in, letting out</span>
                  </li>
                  <li>
                    <span className="garment">Jackets &amp; coats</span>
                    <span className="note">Sleeves, shoulders, linings</span>
                  </li>
                  <li>
                    <span className="garment">Zippers &amp; repairs</span>
                    <span className="note">Replacements, seams, buttons</span>
                  </li>
                  <li>
                    <span className="garment">Office wardrobes</span>
                    <span className="note">New job, new size — bring the whole bag</span>
                  </li>
                </ul>
                <p className="services-more">
                  <Link to="/alterations">More on everyday alterations</Link>
                </p>
              </div>
              <div className="col-formal">
                <h3>For the occasion</h3>
                <ul className="service-list">
                  <li>
                    <span className="garment">Wedding gowns</span>
                    <span className="note">
                      Fitted across several fittings — see the timeline below
                    </span>
                  </li>
                  <li>
                    <span className="garment">Bridesmaid dresses</span>
                  </li>
                  <li>
                    <span className="garment">Suits &amp; tuxedos</span>
                  </li>
                  <li>
                    <span className="garment">Dance &amp; recital costumes</span>
                  </li>
                </ul>
                <p className="services-more">
                  <Link to="/bridal">Planning around a date? Bridal &amp; formal</Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="timeline-band" aria-labelledby="timeline-h">
          <div className="wrap">
            <h2 className="tick" id="timeline-h">
              The gown alterations timeline
            </h2>
            <p className="timeline-intro">
              How far before the wedding to book. Four milestones, counted in weeks before the day
              — call with your date and Rita sets the schedule.
            </p>
            <Timeline />
            <p className="timeline-note">
              Week counts shown as [N] are set with the shop — every gown is different.{" "}
              <a href={PHONE_TEL}>Call with your wedding date</a>.
            </p>
          </div>
        </section>

        <section className="visit" aria-labelledby="visit-h">
          <div className="wrap">
            <h2 className="tick" id="visit-h">
              Visit
            </h2>
            <div className="visit-cols">
              <div>
                <p className="four-pm">The shop closes at 4 on weekdays.</p>
                <p>Come earlier in the day, or on Saturday.</p>
                <address>
                  <p>
                    46 Green Street
                    <br />
                    Huntington, NY 11743
                    <br />
                    In Huntington Village
                  </p>
                  <p>
                    <a href="https://www.google.com/maps/dir/?api=1&destination=Mario%27s+Custom+Tailoring%2C+46+Green+St%2C+Huntington%2C+NY+11743">
                      Directions
                    </a>{" "}
                    · <a href={PHONE_TEL}>{PHONE_NBSP}</a>
                  </p>
                </address>
              </div>
              <div>
                <HoursTable />
              </div>
            </div>
          </div>
        </section>

        <section className="work" aria-labelledby="work-h">
          <div className="wrap">
            <h2 className="tick" id="work-h">
              The work
            </h2>
            <div className="work-grid">
              <PhotoSlot label="CLIENT PHOTO — shop interior from the door — portrait — 4:5" ratio="45" className="w5" />
              <PhotoSlot label="CLIENT PHOTO — hand stitching detail, no garment identifiable — portrait — 3:4" ratio="34" className="w4" />
              <PhotoSlot label="CLIENT PHOTO — spools and notions on the wall — square — 1:1" ratio="11" className="w3" />
              <PhotoSlot label="CLIENT PHOTO — pressing station — square — 1:1" ratio="11" className="w3" />
              <PhotoSlot label="CLIENT PHOTO — work table with pins and chalk — portrait — 3:4" ratio="34" className="w4" />
              <PhotoSlot label="CLIENT PHOTO — storefront on Green Street — portrait — 4:5" ratio="45" className="w5" />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
