import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function FlightsHotelsSection({ className }: { className?: string }) {
  return (
    <section className={cn("mx-auto max-w-7xl px-4 py-12 sm:px-6", className)}>
      <div className="grid gap-6 sm:grid-cols-2">
        <Link
          href="/search?type=flights"
          className="group relative overflow-hidden rounded-xl bg-foreground/90 text-white"
        >
          <div className="relative aspect-[16/10]">
            <Image
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80"
              alt="Flights"
              fill
              className="object-cover opacity-80 transition group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-2xl font-bold">Flights</h3>
              <p className="mt-1 text-sm text-white/90">
                Search Flights & Hotels to our most popular destinations
              </p>
              <span className="mt-4 inline-flex h-9 items-center justify-center rounded-md bg-[var(--madinah-gold)] px-4 text-sm font-medium text-foreground hover:opacity-90">
                Show Flights
              </span>
            </div>
          </div>
        </Link>
        <Link
          href="/search?type=stays"
          className="group relative overflow-hidden rounded-xl bg-foreground/90 text-white"
        >
          <div className="relative aspect-[16/10]">
            <Image
              src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80"
              alt="Hotels"
              fill
              className="object-cover opacity-80 transition group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-2xl font-bold">Hotels</h3>
              <p className="mt-1 text-sm text-white/90">
                Search hotels & places to stay to our most popular destinations
              </p>
              <span className="mt-4 inline-flex h-9 items-center justify-center rounded-md bg-[var(--madinah-gold)] px-4 text-sm font-medium text-foreground hover:opacity-90">
                Show Hotels
              </span>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
