import { Link } from "react-router-dom";
import { areas, categories, serviceReviews, services } from "../data/data";
import Art, { HeroArt } from "../components/Art";
import Stars from "../components/Stars";
import ServiceCard from "../components/ServiceCard";

const steps = [
  ["Choose a service", "Browse local providers and compare price, rating and experience."],
  ["Pick date and time", "Select a free slot and enter your address."],
  ["Track your booking", "View, reschedule or cancel from My Bookings."],
];

export default function Home() {
  const top = [...services].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const jobs = services.reduce((sum, s) => sum + s.jobsDone, 0);
  const average = (services.reduce((sum, s) => sum + s.rating, 0) / services.length).toFixed(1);
  const stats = [[services.length, "Services listed"], [categories.length, "Categories"], [`${jobs.toLocaleString("en-PK")}+`, "Jobs completed"], [average, "Average rating"]];
  const praise = top.map((s) => ({ ...serviceReviews[s.id][0], service: s.title, id: s.id }));

  return (
    <div className="space-y-16">
      <section className="fade-in grid items-center gap-8 border border-black p-6 md:grid-cols-2 md:p-10">
        <div>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Home repairs, booked with people near you</h1>
          <p className="mt-4 text-neutral-700">Electricians, plumbers, AC technicians and more, available at a time that suits you. Clear starting charges, fixed time slots and cash payment after the work.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/services" className="btn">Find a service</Link>
            <Link to="/bookings" className="btn-outline">My bookings</Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-md"><HeroArt /></div>
      </section>

      <section className="grid grid-cols-2 gap-3 text-center md:grid-cols-4">
        {stats.map(([n, label]) => (
          <div key={label} className="border border-black py-6"><p className="text-3xl font-bold">{n}</p><p className="text-sm text-neutral-600">{label}</p></div>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="border border-neutral-300 p-6"><h2 className="text-xl font-bold">The problem</h2><p className="mt-2 text-sm">Finding a reliable technician often means asking neighbours, making several calls, not knowing the charges and waiting without a fixed time.</p></div>
        <div className="bg-black p-6 text-white"><h2 className="text-xl font-bold">How FixitNear helps</h2><p className="mt-2 text-sm">Providers, ratings and starting charges are in one place. You pick a fixed time slot and keep a record of every visit.</p></div>
      </section>

      <section>
        <h2 className="text-2xl font-bold">Categories</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          {categories.map((c) => (
            <Link key={c} to={`/services?category=${encodeURIComponent(c)}`} className="btn-outline flex flex-col items-center gap-2 py-6 text-center transition hover:-translate-y-1"><Art category={c} className="h-14 w-14" />{c}</Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold">Top rated providers</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {top.map((s) => <ServiceCard key={s.id} service={s} />)}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold">How it works</h2>
        <ol className="mt-5 grid gap-6 md:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title} className="border-t-2 border-black pt-4">
              <h3 className="font-semibold">{i + 1}. {title}</h3>
              <p className="mt-1 text-sm text-neutral-700">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-bold">What customers say</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {praise.map((r) => (
            <blockquote key={r.id} className="flex flex-col border border-neutral-300 p-5 text-sm">
              <Stars value={r.stars} />
              <p className="mt-2 flex-1">{r.text}</p>
              <footer className="mt-3 font-semibold">{r.name}, {r.area}<span className="block font-normal text-neutral-600">{r.service}</span></footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="border border-neutral-300 p-6">
        <h2 className="text-xl font-bold">Areas we serve in Hyderabad</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {areas.map((a) => <span key={a} className="border border-black px-3 py-1 text-sm">{a}</span>)}
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4 bg-black p-8 text-white">
        <div>
          <h2 className="text-2xl font-bold">Are you a technician or service provider?</h2>
          <p className="mt-1 text-sm">Get bookings from customers in your area and manage jobs from your own dashboard.</p>
        </div>
        <Link to="/join" className="inline-block border border-white bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-black hover:text-white">Join FixitNear</Link>
      </section>
    </div>
  );
}
