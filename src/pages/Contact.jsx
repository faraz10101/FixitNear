import { useState } from "react";
import { faqs } from "../data/data";
import useLocalStorage from "../hooks/useLocalStorage";

const empty = { name: "", email: "", message: "" };
const info = [["Phone", "0301 2345678"], ["Email", "support@fixitnear.pk"], ["Address", "Latifabad, Hyderabad, Sindh"], ["Hours", "Daily, 9 AM to 8 PM"]];

export default function Contact() {
  const [messages, setMessages] = useLocalStorage("fixitnear_messages", []);
  const [form, setForm] = useState(empty);
  const [sent, setSent] = useState(false);
  const change = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setSent(false); };
  const submit = (e) => {
    e.preventDefault();
    setMessages([{ ...form, date: new Date().toLocaleString() }, ...messages]);
    setForm(empty);
    setSent(true);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <section>
        <h1 className="text-3xl font-bold">Contact us</h1>
        <p className="mt-2 text-sm text-neutral-600">Questions about a booking or a provider? Send us a message and we will reply within one working day.</p>
        <dl className="mt-4 grid gap-2 border border-black p-4 text-sm sm:grid-cols-2">
          {info.map(([k, v]) => <div key={k}><dt className="font-medium">{k}</dt><dd className="text-neutral-700">{v}</dd></div>)}
        </dl>
        <form onSubmit={submit} className="mt-6 space-y-3">
          <input className="field" name="name" aria-label="Name" placeholder="Your name" required value={form.name} onChange={change} />
          <input className="field" name="email" type="email" aria-label="Email" placeholder="Email" required value={form.email} onChange={change} />
          <textarea className="field" name="message" aria-label="Message" placeholder="Message" rows="4" required value={form.message} onChange={change} />
          <button className="btn">Send message</button>
          {sent && <p role="status" className="text-sm font-medium">Thank you. Your message has been sent and we will reply soon.</p>}
        </form>
        {messages.length > 0 && <h2 className="mt-8 font-semibold">Your messages</h2>}
        {messages.map((m, i) => (
          <div key={i} className="mt-3 border border-neutral-300 p-3 text-sm"><p className="font-semibold">{m.name}, {m.date}</p><p>{m.message}</p></div>
        ))}
      </section>
      <section>
        <h2 className="text-2xl font-bold">Common questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q} className="border-b border-neutral-300 py-3"><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-2 text-sm">{a}</p></details>
        ))}
      </section>
    </div>
  );
}
