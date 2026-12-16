import { Link, useParams } from "react-router-dom";
import { categoryDetails, formatPrice, getService, serviceReviews, services, timeSlots } from "../data/data";
import Photo from "../components/Photo";
import ServiceArt from "../components/ServiceArt";
import Stars from "../components/Stars";
import ServiceCard from "../components/ServiceCard";
import NotFound from "./NotFound";

export default function ServiceDetail({ bookings }) {
  const s = getService(useParams().id);
  if (!s) return <NotFound />;
  const mine = bookings.filter((b) => b.serviceId === s.id && b.review?.stars);
  const info = categoryDetails[s.category];
  const related = services.filter((x) => x.id !== s.id).sort((a, b) => (b.category === s.category) - (a.category === s.category)).slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="mb-6 aspect-[2/1] overflow-hidden bg-neutral-100"><Photo key={s.id} src={s.image} alt={s.title} fallback={<ServiceArt id={s.id} />} /></div>
          <p className="text-sm text-neutral-600">{s.category}</p>
          <h1 className="text-3xl font-bold">{s.title}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm"><Stars value={Math.round(s.rating)} /><span className="font-semibold">{s.rating} / 5</span><span className="text-neutral-600">from {s.reviewCount} reviews, {s.jobsDone} jobs completed</span></p>
          <p className="mt-3">{s.description}</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[["What is included", info.includes], ["Not included", info.excludes]].map(([title, items]) => (
              <div key={title} className="border-t-2 border-black pt-3">
                <h2 className="font-semibold">{title}</h2>
                <ul className="mt-2 list-disc pl-5 text-sm">{items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <aside className="h-fit border border-black p-5 text-sm">
          <h2 className="text-lg font-semibold">{s.provider}</h2>
          <p className="mt-1">{s.area}, Hyderabad</p>
          <p>{s.experience} years experience</p>
          <p>Rated {s.rating} / 5</p>
          <p className="mt-2 inline-block border border-black px-2 py-0.5 text-xs">Verified provider</p>
          <p className="mt-4 text-lg font-semibold">From {formatPrice(s.price)}</p>
          <p className="mt-2 text-neutral-600">{timeSlots.length} daily time slots, 9 AM to 8 PM</p>
          <p className="text-neutral-600">Pay in cash after the work is done</p>
          <Link to={`/book/${s.id}`} className="btn mt-4 w-full text-center">Book now</Link>
        </aside>
      </section>
      <section>
        <h2 className="text-2xl font-bold">Customer reviews</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {mine.map((b) => (
            <blockquote key={b.id} className="pop border-2 border-black p-4 text-sm"><Stars value={b.review.stars} /><p>{b.review.text}</p><footer className="mt-2 font-semibold">{b.name} (your review)</footer></blockquote>
          ))}
          {serviceReviews[s.id].map((r) => (
            <blockquote key={r.name} className="border border-neutral-300 p-4 text-sm"><Stars value={r.stars} /><p>{r.text}</p><footer className="mt-2 font-semibold">{r.name}, {r.area}<span className="ml-2 font-normal text-neutral-600">{r.date}</span></footer></blockquote>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-bold">Other services</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">{related.map((x) => <ServiceCard key={x.id} service={x} />)}</div>
      </section>
    </div>
  );
}
