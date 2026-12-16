import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import { areas, categories, services } from "../data/data";
import ServiceCard from "../components/ServiceCard";

export default function Services() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("rating");
  const [area, setArea] = useLocalStorage("fixitnear_area", "");
  const category = params.get("category") || "All";

  const list = services
    .filter((s) => category === "All" || s.category === category)
    .filter((s) => `${s.title} ${s.provider} ${s.area} ${s.category} ${s.description}`.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => Number(b.area === area) - Number(a.area === area) || (sort === "price" ? a.price - b.price : b.rating - a.rating));

  const filtered = category !== "All" || query.trim() !== "";

  return (
    <div>
      <h1 className="text-3xl font-bold">Services</h1>
      <p className="mt-1 text-sm text-neutral-600">Compare local providers by rating, experience and starting charge.</p>
      <div className="mt-6 grid gap-3 md:grid-cols-4">
        <select className="field" aria-label="Your area" value={area} onChange={(e) => setArea(e.target.value)}>
          <option value="">Your area (any)</option>
          {areas.map((a) => <option key={a}>{a}</option>)}
        </select>
        <input className="field" aria-label="Search" placeholder="Search by service, provider or area" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="field" aria-label="Category" value={category} onChange={(e) => setParams(e.target.value === "All" ? {} : { category: e.target.value })}>
          <option value="All">All categories</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="field" aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="rating">Highest rated</option>
          <option value="price">Lowest price</option>
        </select>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-neutral-600">
        <p>Showing {list.length} of {services.length} services</p>
        {filtered && <button type="button" className="underline" onClick={() => { setQuery(""); setParams({}); }}>Clear filters</button>}
      </div>
      {list.length === 0 ? (
        <p className="mt-10 text-center text-neutral-600">No service found. Try another search or category.</p>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => <ServiceCard key={s.id} service={s} near={s.area === area} />)}
        </div>
      )}
    </div>
  );
}
