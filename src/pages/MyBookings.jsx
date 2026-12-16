import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Tracker from "../components/Tracker";
import Stars from "../components/Stars";
import { formatPrice, getService, getStatus } from "../data/data";

const tabs = ["All", "Upcoming", "Completed", "Cancelled", "Rejected"];

export default function MyBookings({ bookings, setBookings }) {
  const message = useLocation().state?.message;
  const [tab, setTab] = useState("All");
  const [confirm, setConfirm] = useState(null);
  const rate = (id, stars) => setBookings((all) => all.map((b) => (b.id === id ? { ...b, review: { ...b.review, stars } } : b)));
  const comment = (id, text) => setBookings((all) => all.map((b) => (b.id === id ? { ...b, review: { ...b.review, text } } : b)));
  const list = bookings.filter((b) => tab === "All" || getStatus(b) === tab);

  const setStatus = (id, status) => setBookings((all) => all.map((b) => (b.id === id ? { ...b, status } : b)));
  const remove = (id) => setBookings((all) => all.filter((b) => b.id !== id));

  return (
    <div>
      <h1 className="text-3xl font-bold">My Bookings</h1>
      {message && <p role="status" className="mt-4 bg-black p-3 text-sm text-white">{message}</p>}
      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={tab === t ? "btn" : "btn-outline"}>{t}</button>
        ))}
      </div>

      {list.length === 0 && (
        <p className="mt-10 text-center text-neutral-600">No bookings here yet. <Link to="/services" className="underline">Book a service</Link></p>
      )}

      <div className="mt-6 space-y-4">
        {list.map((b) => {
          const service = getService(b.serviceId);
          const status = getStatus(b);
          return (
            <article key={b.id} className="border border-neutral-400 p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold">{service?.title ?? "Service"}</h2>
                  <p className="text-sm text-neutral-600">{service?.provider}, booking ID {b.id}</p>
                </div>
                <span className={`border border-black px-3 py-1 text-sm ${status === "Upcoming" ? "bg-black text-white" : status === "Cancelled" ? "line-through" : ""}`}>{status}</span>
              </div>
              <dl className="mt-4 grid gap-2 text-sm md:grid-cols-2">
                <div><dt className="inline font-medium">When: </dt><dd className="inline">{b.date}, {b.slot}</dd></div>
                <div><dt className="inline font-medium">Charges: </dt><dd className="inline">{formatPrice(b.price)}</dd></div>
                <div><dt className="inline font-medium">Customer: </dt><dd className="inline">{b.name}, {b.phone}</dd></div>
                <div><dt className="inline font-medium">Address: </dt><dd className="inline">{b.address}</dd></div>
                {b.notes && <div className="md:col-span-2"><dt className="inline font-medium">Problem: </dt><dd className="inline">{b.notes}</dd></div>}
              </dl>

              <Tracker booking={b} status={status} />
              {status === "Completed" && (
                <div className="mt-4 bg-neutral-100 p-3">
                  <p className="text-sm font-medium">{b.review?.stars ? "Your rating (saved)" : "Rate this visit"}</p>
                  <Stars value={b.review?.stars || 0} onPick={(n) => rate(b.id, n)} />
                  {b.review?.stars && <input className="field" aria-label="Review" placeholder="Write a short review (saves as you type)" value={b.review.text || ""} onChange={(e) => comment(b.id, e.target.value)} />}
                </div>
              )}

              <div className="mt-4 flex flex-wrap gap-2">
                <Link to={`/bookings/${b.id}`} className="btn-outline">View receipt</Link>
                {status === "Upcoming" && confirm !== b.id && (
                  <>
                    <Link to={`/book/${b.serviceId}?edit=${b.id}`} className="btn-outline">Reschedule</Link>
                    <button className="btn" onClick={() => setConfirm(b.id)}>Cancel booking</button>
                  </>
                )}
                {status === "Upcoming" && confirm === b.id && (
                  <>
                    <span className="self-center text-sm font-medium">Cancel this booking?</span>
                    <button className="btn" onClick={() => setStatus(b.id, "Cancelled")}>Yes, cancel</button>
                    <button className="btn-outline" onClick={() => setConfirm(null)}>Keep it</button>
                  </>
                )}
                {status !== "Upcoming" && (
                  <>
                    <Link to={`/book/${b.serviceId}`} className="btn-outline">Book again</Link>
                    <button className="btn-outline" onClick={() => remove(b.id)}>Remove from history</button>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
