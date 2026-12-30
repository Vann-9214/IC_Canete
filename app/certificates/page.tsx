import type { Metadata } from "next";
import { Suspense } from "react";
import { getCertificates } from "@/lib/content";
import { CertificatesBrowser } from "@/components/certificates/certificates-browser";

export const metadata: Metadata = {
  title: "All Certificates",
  description:
    "Verified certificates, competition distinctions, internships, cloud workshops, and leadership recognitions.",
};

export default function CertificatesPage() {
  const certificates = getCertificates();

  return (
    <main className="py-14 md:py-20 min-h-screen">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6 md:px-8">
        <Suspense
          fallback={
            <div className="space-y-8 animate-pulse">
              <div className="h-10 w-56 bg-muted rounded-lg" />
              <div className="h-6 w-96 bg-muted rounded-lg" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="h-72 w-full bg-muted rounded-2xl" />
                <div className="h-72 w-full bg-muted rounded-2xl" />
              </div>
            </div>
          }
        >
          <CertificatesBrowser certificates={certificates} />
        </Suspense>
      </div>
    </main>
  );
}
