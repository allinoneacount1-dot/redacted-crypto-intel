import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-war-room flex flex-col items-center justify-center section-padding">
      <p className="font-document text-[1.2rem] text-nav-text text-center">
        THIS PAGE WAS DESTROYED. STANDARD PROCEDURE.
      </p>
      <Link
        to="/"
        className="mt-8 font-chrome text-[0.85rem] text-nav-text border border-[rgba(233,228,216,0.15)] px-6 py-2.5 hover:border-nav-text transition-colors"
      >
        RETURN TO BASE
      </Link>
    </div>
  );
}
