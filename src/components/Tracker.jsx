const steps = ["Requested", "Accepted", "On the way", "Completed"];

export default function Tracker({ booking, status }) {
  if (status === "Cancelled" || status === "Rejected") return null;
  const current = status === "Completed" ? 3 : steps.indexOf(booking.stage || "Requested");
  return (
    <ol className="mt-4 grid grid-cols-4 text-center text-xs" aria-label="Booking progress">
      {steps.map((step, i) => (
        <li key={step} aria-current={i === current ? "step" : undefined} className={`border-t-4 pt-2 transition-colors duration-700 ${i <= current ? "border-black font-semibold" : "border-neutral-200 text-neutral-400"}`}>{step}</li>
      ))}
    </ol>
  );
}
