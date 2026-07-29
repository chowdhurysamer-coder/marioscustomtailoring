import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const PHONE_TEL = "tel:+16316734608";
export const PHONE_NBSP = "(631) 673-4608";

type PageKey = "alterations" | "bridal" | "visit";

export function SiteNav({ current }: { current?: PageKey }) {
  return (
    <nav className="site-nav" aria-label="Main">
      <div className="wrap">
        <Link className="wordmark" to="/">
          Mario’s Custom Tailoring
        </Link>
        <ul>
          <li>
            <Link to="/alterations" aria-current={current === "alterations" ? "page" : undefined}>
              Alterations
            </Link>
          </li>
          <li>
            <Link to="/bridal" aria-current={current === "bridal" ? "page" : undefined}>
              Bridal &amp; Formal
            </Link>
          </li>
          <li>
            <Link to="/visit" aria-current={current === "visit" ? "page" : undefined}>
              Visit
            </Link>
          </li>
        </ul>
        <a className="nav-phone" href={PHONE_TEL}>
          {PHONE_NBSP}
        </a>
      </div>
    </nav>
  );
}

export function PhotoSlot({
  label,
  ratio,
  className,
}: {
  label: string;
  ratio: "45" | "32" | "11" | "34";
  className?: string;
}) {
  return (
    <div
      className={`photo-slot ratio-${ratio}${className ? ` ${className}` : ""}`}
      role="img"
      aria-label="Placeholder for client photo"
    >
      <span>{label}</span>
    </div>
  );
}

export function HoursTable() {
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => {
    setToday(new Date().getDay());
  }, []);
  const rowClass = (days: number[]) =>
    today !== null && days.includes(today) ? "today" : undefined;
  return (
    <table className="hours-table">
      <caption>Hours</caption>
      <tbody>
        <tr className={rowClass([1, 2, 3, 4, 5])}>
          <th scope="row">Monday – Friday</th>
          <td>9:00 – 4:00</td>
        </tr>
        <tr className={rowClass([6])}>
          <th scope="row">Saturday</th>
          <td>9:00 – 3:00</td>
        </tr>
        <tr className={rowClass([0])}>
          <th scope="row">Sunday</th>
          <td>Closed</td>
        </tr>
      </tbody>
    </table>
  );
}

const MILESTONES = [
  { step: "01", title: "First fitting", note: "The gown, pinned to you for the first time." },
  { step: "02", title: "Second fitting", note: "The main alterations, checked on your body." },
  { step: "03", title: "Final fitting", note: "Last adjustments, everything confirmed." },
  { step: "04", title: "Pickup", note: "Pressed and ready ahead of the day." },
];

// The site's one animation: the chalk rule draws when the timeline scrolls
// into view. Honors prefers-reduced-motion via CSS.
export function Timeline({ detailed = false }: { detailed?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    document.documentElement.classList.add("js");
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("drawn");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("drawn");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="timeline" ref={ref}>
      <div className="timeline-rule" aria-hidden="true" />
      {MILESTONES.map((m) => (
        <div className="milestone" key={m.step}>
          <span className="step">{m.step}</span>
          <span className="weeks">
            [N]
            <span className="weeks-label">weeks before</span>
          </span>
          <h3>{m.title}</h3>
          {detailed && <p className="small">{m.note}</p>}
        </div>
      ))}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <Link className="wordmark" to="/">
            Mario’s Custom Tailoring
          </Link>
          <address>
            <p>
              46 Green Street, Huntington, NY 11743
              <br />
              <a href={PHONE_TEL}>{PHONE_NBSP}</a>
            </p>
          </address>
          <p className="small">© 2026 Mario’s Custom Tailoring</p>
        </div>
        <div>
          <ul className="footer-hours">
            <li>
              <span>Monday – Friday</span>
              <span>9:00 – 4:00</span>
            </li>
            <li>
              <span>Saturday</span>
              <span>9:00 – 3:00</span>
            </li>
            <li>
              <span>Sunday</span>
              <span>Closed</span>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
