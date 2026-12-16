import { sceneSvg } from "../data/scenes";

export default function ServiceArt({ id, className = "" }) {
  return (
    <svg
      viewBox="0 0 400 260"
      preserveAspectRatio="xMidYMid slice"
      className={`h-full w-full ${className}`}
      role="img"
      aria-label="Illustration of the service"
      dangerouslySetInnerHTML={{ __html: sceneSvg(id) }}
    />
  );
}
