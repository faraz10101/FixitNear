import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import useLocalStorage from "./hooks/useLocalStorage";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Book from "./pages/Book";
import MyBookings from "./pages/MyBookings";
import ServiceDetail from "./pages/ServiceDetail";
import BookingDetail from "./pages/BookingDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Provider from "./pages/Provider";
import Profile from "./pages/Profile";
import Join from "./pages/Join";
import NotFound from "./pages/NotFound";
import { getService } from "./data/data";

const titles = { "/services": "Services", "/bookings": "My Bookings", "/provider": "Provider Dashboard", "/about": "About", "/contact": "Contact and FAQs", "/profile": "My Profile", "/join": "Join as a Provider" };

const pageTitle = (path) => {
  if (path === "/") return "FixitNear | Neighbourhood Service Booking";
  const [, section, id] = path.split("/");
  const name = id ? { services: getService(id)?.title, book: "Book a service", bookings: "Booking receipt" }[section] : titles[path];
  return `${name || "Page not found"} | FixitNear`;
};

export default function App() {
  const [bookings, setBookings] = useLocalStorage("fixitnear_bookings", []);
  const [profile, setProfile] = useLocalStorage("fixitnear_profile", { name: "", phone: "", address: "" });
  const location = useLocation();
  const active = bookings.filter((b) => b.status === "Upcoming").length;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = pageTitle(location.pathname);
  }, [location.pathname]);

  return (
    <Layout count={active}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/book/:id" element={<Book key={location.key} bookings={bookings} setBookings={setBookings} profile={profile} setProfile={setProfile} />} />
        <Route path="/bookings" element={<MyBookings bookings={bookings} setBookings={setBookings} />} />
        <Route path="/services/:id" element={<ServiceDetail bookings={bookings} />} />
        <Route path="/bookings/:id" element={<BookingDetail bookings={bookings} />} />
        <Route path="/provider" element={<Provider bookings={bookings} setBookings={setBookings} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/join" element={<Join />} />
        <Route path="/profile" element={<Profile profile={profile} setProfile={setProfile} bookings={bookings} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
