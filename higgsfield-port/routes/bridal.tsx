import { createFileRoute } from "@tanstack/react-router";

import {
  SiteNav,
  SiteFooter,
  PhotoSlot,
  Timeline,
  PHONE_TEL,
  PHONE_NBSP,
} from "../components/site/site";

export const Route = createFileRoute("/bridal")({
  head: () => ({
    meta: [
      { title: "Bridal & Formal Alterations — Mario’s Custom Tailoring, Huntington NY" },
      {
        name: "description",
        content:
          "Wedding gown, bridesmaid dress, suit, and recital costume alterations in Huntington Village. When to book fittings before the day. Call (631) 673-4608 with your date.",
      },
    ],
  }),
  component: BridalPage,
});

function BridalPage() {
  return (
    <>
      <SiteNav current="bridal" />
      <main id="main">
        <header className="page-head">
          <div className="wrap">
            <h1>One garment, one date.</h1>
            <p className="lede">
              Wedding gowns, bridesmaid dresses, suits, and dance costumes are fitted to a
              calendar, not a rack. The first call to make — after the dress — is this one:{" "}
              <a href={PHONE_TEL}>{PHONE_NBSP}</a>, with your date.
            </p>
          </div>
        </header>

        <div className="page-body">
          <section className="timeline-band" aria-labelledby="timeline-h">
            <div className="wrap">
              <h2 className="tick" id="timeline-h">
                The gown alterations timeline
              </h2>
              <p className="timeline-intro">
                Four milestones, counted in weeks before the wedding. Rita sets the exact weeks for
                your gown when you call.
              </p>
              <Timeline detailed />
              <p className="timeline-note">
                Week counts shown as [N] are set with the shop — they depend on the gown and the
                season. Booking early gets you the schedule; calling late gets you whatever is left
                of it.
              </p>
            </div>
          </section>

          <section className="visit" aria-labelledby="formal-h">
            <div className="wrap">
              <h2 className="tick" id="formal-h">
                Not just gowns
              </h2>
              <div className="two-col" style={{ marginTop: "40px" }}>
                <div>
                  <ul className="service-list">
                    <li>
                      <span className="garment">Bridesmaid dresses</span>
                      <span className="note">
                        Hems, straps, and taking in — often on a shorter clock than the gown
                      </span>
                    </li>
                    <li>
                      <span className="garment">Suits &amp; tuxedos</span>
                      <span className="note">
                        Sleeves, trousers, and the jacket brought in to fit
                      </span>
                    </li>
                    <li>
                      <span className="garment">Dance &amp; recital costumes</span>
                      <span className="note">Fitted for movement, deadline respected</span>
                    </li>
                  </ul>
                  <p className="services-more">
                    Before you come in with a gown, <a href={PHONE_TEL}>call first</a> — it gets you
                    a proper slot instead of a wait.
                  </p>
                </div>
                <div>
                  <PhotoSlot
                    label="CLIENT PHOTO — beadwork or hem detail in progress, garment and client not identifiable — portrait — 3:4"
                    ratio="34"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
