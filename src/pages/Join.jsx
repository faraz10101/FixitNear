import { useState } from "react";
import { areas, categories } from "../data/data";
import useLocalStorage from "../hooks/useLocalStorage";

const empty = { name: "", phone: "", category: "", area: "", experience: "", about: "" };

export default function Join() {
  const [, setApplications] = useLocalStorage("fixitnear_applications", []);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const phone = form.phone.replace(/[\s-]/g, "");
    if (form.name.trim().length < 3) return setError("Enter your full name (at least 3 letters).");
    if (!/^03\d{9}$/.test(phone)) return setError("Enter an 11 digit mobile number starting with 03.");
    if (!form.category) return setError("Select the service you provide.");
    if (!form.area.trim()) return setError("Enter the area you can work in.");
    if (form.experience === "" || Number(form.experience) < 0) return setError("Enter your years of experience.");
    const ref = `FN-P${Date.now().toString(36).toUpperCase()}`;
    setApplications((list) => [{ ...form, phone, id: ref, date: new Date().toLocaleString() }, ...list]);
    setError("");
    setForm(empty);
    setDone(ref);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold">Join FixitNear as a provider</h1>
      <p className="mt-2 text-sm text-neutral-600">Receive booking requests from customers in your area, choose which jobs to accept and track your earnings from one dashboard.</p>
      <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
        {["No joining fee", "Fixed time slots", "Cash paid by customer"].map((t) => <li key={t} className="border border-black p-3 text-center">{t}</li>)}
      </ul>
      {done && <p role="status" className="mt-6 bg-black p-4 text-sm text-white">Application received. Your reference number is {done}. Our team will call you within two working days.</p>}
      <form onSubmit={submit} noValidate className="mt-6 space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm font-medium">Full name<input className="field" name="name" value={form.name} onChange={change} /></label>
          <label className="text-sm font-medium">Mobile number<input className="field" name="phone" type="tel" placeholder="03001234567" value={form.phone} onChange={change} /></label>
          <label className="text-sm font-medium">Service you provide
            <select className="field" name="category" value={form.category} onChange={change}><option value="">Select a category</option>{categories.map((c) => <option key={c}>{c}</option>)}</select>
          </label>
          <label className="text-sm font-medium">Area you work in
            <input className="field" name="area" list="areas" value={form.area} onChange={change} /><datalist id="areas">{areas.map((a) => <option key={a} value={a} />)}</datalist>
          </label>
          <label className="text-sm font-medium">Years of experience<input className="field" name="experience" type="number" min="0" value={form.experience} onChange={change} /></label>
        </div>
        <label className="block text-sm font-medium">About your work (optional)<textarea className="field" name="about" rows="3" value={form.about} onChange={change} /></label>
        {error && <p role="alert" className="border-2 border-black p-3 text-sm font-medium">{error}</p>}
        <button className="btn">Submit application</button>
      </form>
    </div>
  );
}
