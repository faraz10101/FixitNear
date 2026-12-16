import { useState } from "react";

export default function Photo({ src, alt, fallback }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return fallback;
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover grayscale transition duration-500 hover:scale-105 hover:grayscale-0" />;
}
