import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `border-b-2 py-1 text-sm ${isActive ? "border-black font-semibold" : "border-transparent hover:border-neutral-400"}`;

export default function Layout({ children, count }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const links = [
    ["/", "Home", true],
    ["/services", "Services"],
    ["/bookings", `My Bookings (${count})`],
    ["/provider", "Provider Panel"],
    ["/about", "About"],
    ["/contact", "Contact"],
    ["/profile", "Profile"],
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white text-black">
      <header className="sticky top-0 z-10 border-b border-black bg-white print:hidden">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <Link to="/" className="text-xl font-bold tracking-tight">FixitNear</Link>
          <button type="button" className="btn-outline !px-3 !py-1.5 md:hidden" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
          <div className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 md:flex md:w-auto md:flex-row md:gap-4`}>
            {links.map(([to, label, end]) => <NavLink key={to} to={to} end={end} className={linkClass}>{label}</NavLink>)}
          </div>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10"><div key={pathname} className="fade-in">{children}</div></main>
      <footer className="bg-black text-sm text-white print:hidden">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-3">
          <div><p className="text-lg font-bold">FixitNear</p><p className="mt-1">Home services in your neighbourhood. Book a trusted technician for a time that suits you.</p></div>
          <div className="flex flex-col gap-1">
            <Link to="/services">Services</Link><Link to="/bookings">My Bookings</Link><Link to="/join">Join as a provider</Link><Link to="/about">About</Link><Link to="/contact">Contact and FAQs</Link>
          </div>
          <div className="space-y-1"><p>Hyderabad, Sindh</p><p>Daily, 9 AM to 8 PM</p><p>0301 2345678</p><p>support@fixitnear.pk</p></div>
        </div>
        <p className="border-t border-neutral-700 py-3 text-center text-xs text-neutral-400">&copy; {new Date().getFullYear()} FixitNear. All rights reserved.</p>
      </footer>
    </div>
  );
}
