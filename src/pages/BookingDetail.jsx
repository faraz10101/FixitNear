import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { formatPrice, getService, getStatus, timeSlots } from "../data/data";
import Tracker from "../components/Tracker";
import NotFound from "./NotFound";

function Countdown({ booking }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const hour = timeSlots.find((s) => s.label === booking.slot)?.start ?? 9;
  const left = Math.floor((new Date(`${booking.date}T${String(hour).padStart(2, "0")}:00`) - now) / 1000);
  if (left <= 0) return <p className="mt-4 bg-black p-3 text-center text-white">Your visit time has started.</p>;
  return (
    <p className="mt-4 bg-black p-3 text-center text-white">
      Visit starts in <span className="font-bold tabular-nums">{Math.floor(left / 86400)}d {Math.floor(left / 3600) % 24}h {Math.floor(left / 60) % 60}m {left % 60}s</span>
    </p>
  );
}

export default function BookingDetail({ bookings }) {
  const { id } = useParams();
  const b = bookings.find((x) => x.id === id);
  if (!b) return <NotFound />;
  const s = getService(b.serviceId);
  const rows = [
    ["Booking ID", b.id], ["Status", getStatus(b)], ["Service", s?.title], ["Provider", s?.provider],
    ["Date", b.date], ["Time", b.slot], ["Customer", b.name], ["Mobile", b.phone],
    ["Address", b.address], ["Problem", b.notes || "Not provided"], ["Extra work", b.extras?.join(", ") || "None"], ["Urgent", b.urgent ? "Yes" : "No"], ["Estimated total", formatPrice(b.price)], ["Payment", "Cash after work"],
  ];
  return (
    <div className="mx-auto max-w-xl border border-black p-6">
      <h1 className="text-2xl font-bold">Booking receipt</h1>
      {getStatus(b) === "Upcoming" && <Countdown booking={b} />}
      <Tracker booking={b} status={getStatus(b)} />
      <dl className="mt-4 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-t border-neutral-300 py-2">
            <dt className="font-medium">{k}</dt><dd className="text-right">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex gap-2 print:hidden">
        <button className="btn" onClick={() => window.print()}>Print receipt</button>
        <Link to="/bookings" className="btn-outline">Back to bookings</Link>
      </div>
    </div>
  );
}
