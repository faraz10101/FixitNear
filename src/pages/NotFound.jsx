import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-neutral-600">This page or booking does not exist.</p>
      <Link to="/" className="btn mt-6">Go to home</Link>
    </div>
  );
}
