import { createFileRoute } from "@tanstack/react-router";

import {
  SiteNav,
  SiteFooter,
  PhotoSlot,
  HoursTable,
  PHONE_TEL,
} from "../components/site/site";

export const Route = createFileRoute("/alterations")({
  head: () => ({
    meta: [
      { title: "Everyday Alterations — Mario’s Custom Tailoring, Huntington NY" },
      {
        name: "description",
        content:
          "Hems, waists, sleeves, zippers, and whole-wardrobe alterations at Mario’s Custom Tailoring, 46 Green Street, Huntington Village. (631) 673-4608.",
      },
    ],
  }),
  component: AlterationsPage,
});

function AlterationsPage() {
  return (
    <>
      <SiteNav current="alterations" />
      <main id="main">
        <header className="page-head">
          <div className="wrap">
            <h1>Everyday alterations.</h1>
            <p className="lede">
              The clothes you already own, made to fit. Drop off during shop hours — weekdays until
              4, Saturday until 3.
            </p>
          </div>
        </header>

        <div className="page-body">
          <div className="wrap two-col">
            <div>
              <ul className="service-list">
                <li>
                  <span className="garment">Trousers &amp; jeans</span>
                  <span className="note">
                    Hems and cuffs, tapering the leg, waists let out or taken in
                  </span>
                </li>
                <li>
                  <span className="garment">Skirts &amp; dresses</span>
                  <span className="note">Hems, taking in through the body, straps and necklines</span>
                </li>
                <li>
                  <span className="garment">Shirts &amp; blouses</span>
                  <span className="note">Sleeves shortened, darts, slimming through the body</span>
                </li>
                <li>
                  <span className="garment">Jackets &amp; coats</span>
                  <span className="note">Sleeve length, shoulders, relining</span>
                </li>
                <li>
                  <span className="garment">Zippers &amp; repairs</span>
                  <span className="note">
                    Zipper replacement, opened seams, buttons and buttonholes
                  </span>
                </li>
                <li>
                  <span className="garment">Office wardrobes</span>
                  <span className="note">
                    Starting a new job, or dressing a new size — bring everything in one bag and it
                    comes back fitting like yours
                  </span>
                </li>
              </ul>
              <p className="services-more">
                Something not listed? <a href={PHONE_TEL}>Call and ask</a> — this list is the common
                work, not the whole of it.
              </p>
            </div>
            <div>
              <PhotoSlot
                label="CLIENT PHOTO — pinned trouser hem on the work table — portrait — 3:4"
                ratio="34"
              />
              <p className="services-more">
                <a className="btn" href={PHONE_TEL}>
                  Call the shop
                </a>
              </p>
              <div style={{ marginTop: "40px" }}>
                <HoursTable />
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
