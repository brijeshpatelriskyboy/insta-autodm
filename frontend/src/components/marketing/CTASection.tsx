import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { billingDisclosure } from "@/lib/marketing-data";

export function CTASection() {
  return (
    <section className="pb-12 pt-6 sm:pb-16 sm:pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-[#a51d66] px-5 py-12 text-center sm:px-16">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]" />
            <div className="relative">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Create an account and connect Instagram
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-white leading-relaxed">
                {billingDisclosure}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link href="/register">
                  <Button
                    size="lg"
                    className="!bg-white !bg-none !text-brand-800 hover:!bg-brand-50"
                  >
                    Create Account
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="!border-white/70 !bg-transparent !text-white hover:!bg-white/10"
                  >
                    Contact
                  </Button>
                </Link>
              </div>
            </div>
          </div>
      </div>
    </section>
  );
}
