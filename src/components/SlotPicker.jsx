import { timeSlots } from "../data/data";

const days = () =>
  Array.from({ length: 10 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return { value: d.toLocaleDateString("en-CA"), week: d.toLocaleDateString("en-US", { weekday: "short" }), day: d.getDate(), month: d.toLocaleDateString("en-US", { month: "short" }) };
  });

export default function SlotPicker({ date, slot, stateOf, onDate, onSlot }) {
  const free = timeSlots.filter((s) => !stateOf(s)).length;
  return (
    <div className="space-y-4">
      <p className="text-sm font-medium">Choose a day</p>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {days().map((d) => (
          <button type="button" key={d.value} aria-pressed={date === d.value} onClick={() => onDate(d.value)} className={`min-w-16 shrink-0 cursor-pointer border py-2 text-center text-xs transition hover:-translate-y-0.5 ${date === d.value ? "border-black bg-black text-white" : "border-neutral-300"}`}>
            {d.week}<span className="block text-2xl font-bold">{d.day}</span>{d.month}
          </button>
        ))}
      </div>
      {date && (
        <div key={date} className="fade-in">
          <p className="mb-2 text-sm font-medium">Choose a time ({free} of {timeSlots.length} available)</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {timeSlots.map((s) => {
              const state = stateOf(s);
              return (
                <button type="button" key={s.label} disabled={!!state} aria-pressed={slot === s.label} onClick={() => onSlot(s.label)} className={`border p-3 text-left text-sm transition ${state ? "border-dashed border-neutral-300 text-neutral-400" : slot === s.label ? "pop cursor-pointer border-black bg-black text-white" : "cursor-pointer border-neutral-400 hover:border-black hover:shadow-[4px_4px_0_black]"}`}>
                  <span className="block font-semibold">{s.label}</span>{state || (slot === s.label ? "Selected" : "Available")}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
