import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-lg p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#101F38]/10 text-[#101F38]">
          <AlertTriangle className="h-6 w-6 text-[#F49A17]" />
        </div>
        <h1 className="text-2xl font-bold text-[#101F38] mb-2">
          Page Not Found
        </h1>
        <p className="text-sm text-slate-600 mb-6">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#101F38] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#192E52] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/request-assistance"
            className="inline-flex items-center justify-center rounded-md bg-[#F49A17] px-4 py-2.5 text-sm font-semibold text-[#101F38] hover:bg-[#D9820B] transition-colors"
          >
            Request Assistance
          </Link>
        </div>
      </div>
    </main>
  );
}
