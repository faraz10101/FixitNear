import { Link } from "react-router-dom";
import { areas, categories, services } from "../data/data";

const values = [
  ["Local providers", "We list service providers from neighbourhoods across Hyderabad, so help is never far away."],
  ["Clear pricing", "Every service shows its starting charge before you book. Extra work is agreed before it starts."],
  ["Simple booking", "Choose a slot, confirm, and manage everything from one page."],
];

const process = [
  ["We check", "Each provider gives their identity details, experience and work area before being listed."],
  ["Customers rate", "Only customers who booked and completed a visit can rate the provider."],
  ["We follow up", "Providers with repeated late arrivals or poor ratings are reviewed and can be removed."],
];

export default function About() {
  const jobs = services.reduce((sum, s) => sum + s.jobsDone, 0);
  const stats = [[services.length, "Services listed"], [categories.length, "Categories"], [areas.length, "Areas covered"], [`${jobs.toLocaleString("en-PK")}+`, "Jobs completed"]];
  return (
    <div className="space-y-10">
      <section className="max-w-2xl">
        <h1 className="text-3xl font-bold">About FixitNear</h1>
        <p className="mt-3">FixitNear is a neighbourhood service booking portal. It helps households find a suitable technician and book a visit without making phone calls to several shops.</p>
        <p className="mt-3">Customers get a fixed time slot, a starting charge and a record of every visit. Providers get organised job requests and a simple dashboard to manage their day.</p>
      </section>
      <section className="grid grid-cols-2 gap-4 text-center md:grid-cols-4">
        {stats.map(([n, label]) => (
          <div key={label} className="bg-black py-8 text-white"><p className="text-4xl font-bold">{n}</p><p className="text-sm">{label}</p></div>
        ))}
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        {values.map(([t, d]) => (
          <div key={t} className="border-t-2 border-black pt-3"><h2 className="font-semibold">{t}</h2><p className="mt-1 text-sm">{d}</p></div>
        ))}
      </section>
      <section>
        <h2 className="text-2xl font-bold">How we keep quality high</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {process.map(([t, d], i) => (
            <div key={t} className="border border-neutral-300 p-5"><p className="text-sm text-neutral-600">Step {i + 1}</p><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm">{d}</p></div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-bold">Where we work</h2>
        <p className="mt-2 text-sm">{areas.join(", ")}.</p>
      </section>
      <div className="flex flex-wrap gap-3">
        <Link to="/services" className="btn">Browse services</Link>
        <Link to="/join" className="btn-outline">Join as a provider</Link>
      </div>
    </div>
  );
}
