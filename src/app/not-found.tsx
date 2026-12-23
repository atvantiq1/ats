import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="wrap grid min-h-[60svh] content-center gap-6 py-20">
      <h1 className="display max-w-[16ch]">We could not find that page.</h1>
      <p className="lead">It may have moved. Every service is listed on the home page.</p>
      <Link href="/" className="btn btn-primary w-fit">
        Back to the home page <Arrow />
      </Link>
    </div>
  );
}
