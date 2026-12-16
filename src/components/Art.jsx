const paths = {
  Electrical: "M68 8 30 66h26l-6 46 40-62H62z",
  Plumbing: "M60 10C45 36 32 54 32 76a28 28 0 0 0 56 0C88 54 75 36 60 10zM46 78a14 14 0 0 0 14 14",
  "AC & Appliances": "M12 26h96v36H12zM24 50h72M34 74c-6 10 6 14 0 24M60 74c-6 10 6 14 0 24M86 74c-6 10 6 14 0 24",
  Cleaning: "M70 10 56 62M36 62h40l8 46H24zM40 84v24M56 84v24M96 24v20M86 34h20",
  Carpentry: "M24 24h52l14 18H62v-6H24zM46 36h16v74H46z",
  Painting: "M20 18h68v28H20zM88 32h12v30H58v18M50 80h16v32H50z",
  "Pest Control": "M44 44h32v64H44zM52 44V30h16v14M68 30V18h16M92 22l8-4M94 32h12M92 42l8 4",
};

export default function Art({ category, className = "h-24 w-24" }) {
  return (
    <svg viewBox="0 0 120 120" className={`draw ${className}`} fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={paths[category]} />
    </svg>
  );
}

export function HeroArt() {
  return (
    <svg viewBox="0 0 400 300" className="w-full" fill="none" stroke="black" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" role="img" aria-label="A house with a technician">
      <g className="draw"><path d="M20 270h360M60 270V130l110-80 110 80v140" /><path d="M140 270v-80h60v80M90 150h40v35H90zM210 150h40v35h-40z" /></g>
      <circle cx="325" cy="190" r="18" fill="black" />
      <path d="M325 210v35m0 0-15 25m15-25 15 25m-15-55-25 15m25-15 25 12" />
      <path d="M348 222h22v18h-22z" fill="black" />
      <g className="float"><circle cx="330" cy="70" r="32" fill="black" /><path d="m316 70 10 10 19-20" stroke="white" /></g>
    </svg>
  );
}
