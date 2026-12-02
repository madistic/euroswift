import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#F4F6F9] px-4">
      <div className="card-brand max-w-md w-full p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-[#0B2046] text-[#FF8000]">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold text-[#0B2046] mb-2">
          Page Not Found
        </h1>
        <p className="text-sm text-[#1D3D73]/85 mb-6">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-secondary-navy">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link href="/request-assistance" className="btn-primary">
            Book a Service
          </Link>
        </div>
      </div>
    </main>
  );
}
