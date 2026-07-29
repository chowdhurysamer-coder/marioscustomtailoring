import { createFileRoute } from "@tanstack/react-router";

import {
  SiteNav,
  SiteFooter,
  PhotoSlot,
  HoursTable,
  PHONE_TEL,
} from "../components/site/site";

export const Route = createFileRoute("/visit")({
  head: () => ({
    meta: [
      { title: "Visit — Mario’s Custom Tailoring, 46 Green St, Huntington NY" },
      {
        name: "description",
        content:
          "Mario’s Custom Tailoring, 46 Green Street, Huntington Village, NY 11743. Weekdays 9–4, Saturday 9–3, closed Sunday. (631) 673-4608.",
      },
    ],
  }),
  component: VisitPage,
});

function VisitPage() {
  return (
    <>
      <SiteNav current="visit" />
      <main id="main">
        <header className="page-head">
          <div className="wrap">
            <h1>46 Green Street.</h1>
            <p className="lede">
              In Huntington Village. Note the hours before you come —{" "}
              <strong>the shop closes at 4 on weekdays</strong>, and at 3 on Saturday.
            </p>
          </div>
        </header>

        <div className="page-body">
          <div className="wrap two-col">
            <div>
              <HoursTable />
              <address style={{ marginTop: "40px" }}>
                <p>
                  Mario’s Custom Tailoring
                  <br />
                  46 Green Street
                  <br />
                  Huntington, NY 11743
                </p>
                <p>
                  <a href="https://www.google.com/maps/dir/?api=1&destination=Mario%27s+Custom+Tailoring%2C+46+Green+St%2C+Huntington%2C+NY+11743">
                    Directions
                  </a>
                </p>
              </address>
              <p className="services-more">
                <a className="btn" href={PHONE_TEL}>
                  Call the shop
                </a>
              </p>
            </div>
            <div>
              <PhotoSlot label="CLIENT PHOTO — storefront on Green Street — portrait — 4:5" ratio="45" />
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
