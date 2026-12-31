import Image from "next/image";
import { Logo } from "@/components/brand/logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <Image
          src="/images/hero/hero-02.jpg"
          alt="A pizzeria dining room with a wood-fired oven"
          fill
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
        <div className="absolute bottom-10 left-10 right-10 text-white">
          <p className="font-display text-3xl font-bold leading-tight">Great food, at your door or your table.</p>
          <p className="mt-2 text-white/80">Order delivery or pickup, or book a table, from local restaurants.</p>
        </div>
      </div>

      <main className="flex flex-col px-4 py-8 sm:px-10">
        <Logo size="sm" />
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">{children}</div>
      </main>
    </div>
  );
}
