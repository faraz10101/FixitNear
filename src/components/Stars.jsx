export default function Stars({ value, onPick }) {
  return (
    <span className="text-xl">
      {[1, 2, 3, 4, 5].map((n) =>
        onPick ? (
          <button type="button" key={n} aria-label={`${n} stars`} onClick={() => onPick(n)} className="cursor-pointer px-0.5 hover:scale-125">{n <= value ? "★" : "☆"}</button>
        ) : (
          <span key={n}>{n <= value ? "★" : "☆"}</span>
        )
      )}
    </span>
  );
}
