import { useState } from "react";
import { formatPrice, getStatus } from "../data/data";

export default function Profile({ profile, setProfile, bookings }) {
  const [form, setForm] = useState(profile);
  const [saved, setSaved] = useState(false);
  const change = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setSaved(false); };
  const submit = (e) => { e.preventDefault(); setProfile(form); setSaved(true); };

  const done = bookings.filter((b) => getStatus(b) === "Completed");
  const stats = [
    ["Total bookings", bookings.length],
    ["Upcoming", bookings.filter((b) => getStatus(b) === "Upcoming").length],
    ["Completed", done.length],
    ["Total spent", formatPrice(done.reduce((sum, b) => sum + b.price, 0))],
  ];

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div className="grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="border border-black py-4"><p className="text-xl font-bold">{value}</p><p className="text-xs text-neutral-600">{label}</p></div>
        ))}
      </div>
      <form onSubmit={submit} className="space-y-4">
        <h1 className="text-3xl font-bold">My profile</h1>
        <p className="text-sm text-neutral-600">These details fill in your next booking form automatically.</p>
        {[["name", "Full name"], ["phone", "Mobile number"], ["address", "Address"]].map(([key, label]) => (
          <label key={key} className="block text-sm font-medium">{label}
            <input className="field" name={key} value={form[key]} onChange={change} />
          </label>
        ))}
        <button className="btn">Save profile</button>
        {saved && <p role="status" className="text-sm font-medium">Profile saved.</p>}
      </form>
    </div>
  );
}
