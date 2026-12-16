import { Link } from "react-router-dom";
import Photo from "./Photo";
import ServiceArt from "./ServiceArt";
import { formatPrice } from "../data/data";

export default function ServiceCard({ service: s, near }) {
  return (
    <article className="fade-in group flex flex-col border border-neutral-300 p-5 transition duration-300 hover:-translate-y-1 hover:border-black hover:shadow-[6px_6px_0_black]">
      <Link to={`/services/${s.id}`} className="-mx-5 -mt-5 mb-4 block aspect-[3/2] overflow-hidden bg-neutral-100" aria-label={s.title}>
        <Photo src={s.image} alt={s.title} fallback={<ServiceArt id={s.id} className="transition duration-500 group-hover:scale-105" />} />
      </Link>
      <p className="text-sm text-neutral-600">{s.category}{near && <span className="ml-2 bg-black px-2 py-0.5 text-xs text-white">In your area</span>}</p>
      <h3 className="mt-1 text-lg font-semibold"><Link to={`/services/${s.id}`} className="hover:underline">{s.title}</Link></h3>
      <p className="mt-2 flex-1 text-sm text-neutral-700">{s.description}</p>
      <p className="mt-4 text-sm font-medium">{s.provider}, {s.area}</p>
      <p className="text-sm text-neutral-600">{s.experience} years experience, rated {s.rating} / 5 ({s.reviewCount} reviews)</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 pt-4">
        <span className="font-semibold">From {formatPrice(s.price)}</span>
        <div className="flex gap-2"><Link to={`/services/${s.id}`} className="btn-outline">Details</Link><Link to={`/book/${s.id}`} className="btn">Book</Link></div>
      </div>
    </article>
  );
}
