import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import SlotPicker from "../components/SlotPicker";
import ServiceArt from "../components/ServiceArt";
import { extras, URGENT_FEE, formatPrice, getService, getStatus, timeSlots, today } from "../data/data";

export default function Book({ bookings, setBookings, profile, setProfile }) {
  const service = getService(useParams().id);
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const editing = bookings.find((b) => b.id === params.get("edit") && b.serviceId === service?.id && getStatus(b) === "Upcoming");
  const [form, setForm] = useState(() => editing || { ...profile, date: "", slot: "", notes: "" });
  const [error, setError] = useState("");

  if (!service) return <p>Service not found. <Link to="/services" className="underline">View all services</Link></p>;

  const picked = form.extras || [];
  const total = service.price + extras[service.category].filter(([n]) => picked.includes(n)).reduce((sum, [, p]) => sum + p, 0) + (form.urgent ? URGENT_FEE : 0);
  const toggle = (name) => setForm((f) => ({ ...f, extras: picked.includes(name) ? picked.filter((n) => n !== name) : [...picked, name] }));

  const stateOf = (slot) => {
    if (form.date === today() && slot.start <= new Date().getHours()) return "Time passed";
    const taken = bookings.some((b) => b.id !== editing?.id && b.serviceId === service.id && b.date === form.date && b.slot === slot.label && b.status === "Upcoming");
    return taken ? "Already booked" : "";
  };

  const change = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const address = form.address.trim();
    const phone = form.phone.replace(/[\s-]/g, "");
    if (name.length < 3) return setError("Enter your full name (at least 3 letters).");
    if (!/^03\d{9}$/.test(phone)) return setError("Enter an 11 digit mobile number starting with 03.");
    if (address.length < 10) return setError("Enter your complete address.");
    if (!form.date || form.date < today()) return setError("Select today or a future date.");
    const slot = timeSlots.find((s) => s.label === form.slot);
    if (!slot || stateOf(slot)) return setError("Select an available time slot.");

    const booking = {
      ...form, name, phone, address,
      id: editing?.id || `FN-${Date.now().toString(36).toUpperCase()}`,
      serviceId: service.id,
      price: total,
      extras: picked,
      stage: "Requested",
      status: "Upcoming",
    };
    setBookings((list) => (editing ? list.map((b) => (b.id === booking.id ? booking : b)) : [booking, ...list]));
    setProfile({ name, phone, address });
    navigate("/bookings", { state: { message: `Booking ${booking.id} ${editing ? "updated" : "confirmed"}.` } });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <aside className="h-fit border border-black p-5">
        <div className="-mx-5 -mt-5 mb-4 aspect-[3/2] overflow-hidden bg-neutral-100"><ServiceArt id={service.id} /></div>
        <h2 className="text-lg font-semibold">{service.title}</h2>
        <p className="mt-2 text-sm">{service.provider}</p>
        <p className="text-sm text-neutral-600">{service.area}, rated {service.rating} / 5</p>
        <p className="mt-4 border-t border-neutral-300 pt-4 font-semibold">Visit charges from {formatPrice(service.price)}</p>
        <p className="mt-1 text-sm text-neutral-600">Pay in cash after the work is done.</p>
        {form.slot && <p key={form.date + form.slot} className="pop mt-4 bg-black p-3 text-sm text-white">Your visit: {form.date}, {form.slot}</p>}
      </aside>

      <form onSubmit={submit} noValidate className="space-y-4 lg:col-span-2">
        <h1 className="text-3xl font-bold">{editing ? "Reschedule booking" : "Book this service"}</h1>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm font-medium">Full name
            <input className="field" name="name" value={form.name} onChange={change} />
          </label>
          <label className="text-sm font-medium">Mobile number
            <input className="field" name="phone" type="tel" placeholder="03001234567" value={form.phone} onChange={change} />
          </label>
        </div>
        <label className="block text-sm font-medium">Address
          <input className="field" name="address" value={form.address} onChange={change} />
        </label>
        <SlotPicker date={form.date} slot={form.slot} stateOf={stateOf} onDate={(date) => setForm((f) => ({ ...f, date, slot: "" }))} onSlot={(slot) => setForm((f) => ({ ...f, slot }))} />
        <label className="block text-sm font-medium">Describe the problem (optional)
          <textarea className="field" name="notes" rows="3" value={form.notes} onChange={change} />
        </label>
        <fieldset className="border border-neutral-300 p-4 text-sm">
          <legend className="px-1 font-medium">Add extra work (optional)</legend>
          {extras[service.category].map(([name, price]) => (
            <label key={name} className="flex justify-between gap-3 py-1"><span><input type="checkbox" className="mr-2 accent-black" checked={picked.includes(name)} onChange={() => toggle(name)} />{name}</span><span>{formatPrice(price)}</span></label>
          ))}
          <label className="flex justify-between gap-3 border-t border-neutral-200 pt-2 font-medium"><span><input type="checkbox" className="mr-2 accent-black" checked={!!form.urgent} onChange={(e) => setForm((f) => ({ ...f, urgent: e.target.checked }))} />Urgent visit</span><span>{formatPrice(URGENT_FEE)}</span></label>
          <p key={total} className="pop mt-3 bg-black p-3 text-base font-semibold text-white">Estimated total: {formatPrice(total)}</p>
        </fieldset>
        <div className="h-2 bg-neutral-200" title="Form progress">
          <div className="h-full bg-black transition-all duration-500" style={{ width: `${[form.name, form.phone, form.address, form.date, form.slot].filter(Boolean).length * 20}%` }} />
        </div>
        {error && <p role="alert" className="border-2 border-black p-3 text-sm font-medium">{error}</p>}
        <button type="submit" className="btn">{editing ? "Save changes" : "Confirm booking"}</button>
      </form>
    </div>
  );
}
