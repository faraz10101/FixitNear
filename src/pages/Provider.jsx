import { useState } from "react";
import Tracker from "../components/Tracker";
import Stars from "../components/Stars";
import { formatPrice, getService, getStatus, serviceReviews, services, startOf, today } from "../data/data";

const tabs = ["New requests", "Scheduled", "Completed", "Declined"];

const groupOf = (b) => {
  const status = getStatus(b);
  if (status === "Completed") return "Completed";
  if (status === "Cancelled" || status === "Rejected") return "Declined";
  return (b.stage || "Requested") === "Requested" ? "New requests" : "Scheduled";
};
const when = (b) => `${b.date} ${String(startOf(b.slot)).padStart(2, "0")}`;
const empty = {
  "New requests": "No new requests right now. Customer bookings appear here as soon as they are made.",
  Scheduled: "No scheduled jobs. Accepted requests move here.",
  Completed: "No completed jobs yet.",
  Declined: "No declined or cancelled jobs.",
};

export default function Provider({ bookings, setBookings }) {
  const [who, setWho] = useState("All");
  const [tab, setTab] = useState("New requests");
  const [confirm, setConfirm] = useState(null);

  const mine = bookings.filter((b) => who === "All" || b.serviceId === who);
  const groups = Object.fromEntries(tabs.map((t) => [t, mine.filter((b) => groupOf(b) === t)]));
  const upcoming = (a, b) => Number(!!b.urgent) - Number(!!a.urgent) || when(a).localeCompare(when(b));
  groups["New requests"].sort(upcoming);
  groups.Scheduled.sort(upcoming);
  groups.Completed.sort((a, b) => when(b).localeCompare(when(a)));
  groups.Declined.sort((a, b) => when(b).localeCompare(when(a)));

  const todayJobs = groups.Scheduled.filter((b) => b.date === today()).length;
  const earnings = groups.Completed.reduce((sum, b) => sum + b.price, 0);
  const stats = [["New requests", groups["New requests"].length], ["Scheduled", groups.Scheduled.length], ["Completed", groups.Completed.length], ["Earnings", formatPrice(earnings)]];
  const profile = who === "All" ? null : getService(who);
  const rated = mine.filter((b) => b.review?.stars);
  const reviews = profile ? serviceReviews[profile.id] : [];

  const update = (id, change) => setBookings((all) => all.map((b) => (b.id === id ? { ...b, ...change } : b)));

  return (
    <div>
      <h1 className="text-3xl font-bold">Provider dashboard</h1>
      <p className="mt-1 text-sm text-neutral-600">Manage job requests, your schedule and earnings.{todayJobs > 0 && ` You have ${todayJobs} scheduled ${todayJobs === 1 ? "job" : "jobs"} today.`}</p>

      <label className="mt-6 block max-w-sm text-sm font-medium">Provider account
        <select className="field" value={who} onChange={(e) => { setWho(e.target.value); setConfirm(null); }}>
          <option value="All">All providers</option>
          {services.map((s) => <option key={s.id} value={s.id}>{s.provider} ({s.title})</option>)}
        </select>
      </label>

      {profile && (
        <section className="mt-4 grid gap-4 border border-black p-5 text-sm md:grid-cols-3">
          <div><h2 className="text-lg font-semibold">{profile.provider}</h2><p>{profile.title}</p><p className="text-neutral-600">{profile.area}, Hyderabad</p></div>
          <div><p>{profile.experience} years experience</p><p>Rated {profile.rating} / 5 from {profile.reviewCount} reviews</p><p>{profile.jobsDone + groups.Completed.length} jobs completed on FixitNear</p></div>
          <div><p className="inline-block border border-black px-2 py-0.5 text-xs">Verified provider</p><p className="mt-2">Starting charge {formatPrice(profile.price)}</p><p className="text-neutral-600">Payment collected in cash after the job</p></div>
        </section>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="bg-black p-4 text-white"><p className="text-2xl font-bold">{value}</p><p className="text-sm">{label}</p></div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((t) => <button key={t} onClick={() => { setTab(t); setConfirm(null); }} className={tab === t ? "btn" : "btn-outline"}>{t} ({groups[t].length})</button>)}
      </div>

      {groups[tab].length === 0 && <p className="mt-10 text-center text-neutral-600">{empty[tab]}</p>}
      {groups[tab].map((b) => {
        const stage = b.stage || "Requested";
        const status = getStatus(b);
        const rows = [
          ["Customer", b.name],
          ["Mobile", <a key="p" href={`tel:${b.phone}`} className="underline">{b.phone}</a>],
          ["Address", b.address],
          ["Visit", `${b.date}, ${b.slot}`],
          ["Problem", b.notes || "Not provided"],
          ["Extra work", b.extras?.join(", ") || "None"],
          ["Cash to collect", formatPrice(b.price)],
        ];
        return (
          <article key={b.id} className="fade-in mt-4 border border-neutral-400 p-5 text-sm">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h2 className="text-lg font-semibold">{getService(b.serviceId)?.title} {b.urgent && <span className="ml-2 bg-black px-2 py-1 text-xs text-white">Urgent</span>}</h2>
              <span className="text-neutral-600">{b.id}</span>
            </div>
            <dl className="mt-3 grid gap-x-6 gap-y-1 md:grid-cols-2">
              {rows.map(([k, v]) => <div key={k}><dt className="inline font-medium">{k}: </dt><dd className="inline">{v}</dd></div>)}
            </dl>
            <Tracker booking={b} status={status} />
            {status === "Completed" && b.review?.stars && (
              <div className="mt-4 bg-neutral-100 p-3"><p className="font-medium">Customer rating</p><Stars value={b.review.stars} />{b.review.text && <p>{b.review.text}</p>}</div>
            )}
            {status === "Upcoming" && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {stage === "Requested" && confirm !== b.id && <><button className="btn" onClick={() => update(b.id, { stage: "Accepted" })}>Accept job</button><button className="btn-outline" onClick={() => setConfirm(b.id)}>Decline</button></>}
                {stage === "Requested" && confirm === b.id && <><span className="font-medium">Decline this request?</span><button className="btn" onClick={() => update(b.id, { status: "Rejected" })}>Yes, decline</button><button className="btn-outline" onClick={() => setConfirm(null)}>Keep it</button></>}
                {stage === "Accepted" && <button className="btn" onClick={() => update(b.id, { stage: "On the way" })}>Start travelling</button>}
                {stage === "On the way" && <button className="btn" onClick={() => update(b.id, { status: "Completed" })}>Mark completed</button>}
              </div>
            )}
          </article>
        );
      })}

      {(rated.length > 0 || reviews.length > 0) && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Customer reviews</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {rated.map((b) => (
              <blockquote key={b.id} className="border-2 border-black p-4 text-sm"><Stars value={b.review.stars} /><p>{b.review.text}</p><footer className="mt-2 font-semibold">{b.name}<span className="ml-2 font-normal text-neutral-600">Recent</span></footer></blockquote>
            ))}
            {reviews.map((r) => (
              <blockquote key={r.name} className="border border-neutral-300 p-4 text-sm"><Stars value={r.stars} /><p>{r.text}</p><footer className="mt-2 font-semibold">{r.name}, {r.area}<span className="ml-2 font-normal text-neutral-600">{r.date}</span></footer></blockquote>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
