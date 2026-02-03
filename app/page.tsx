import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="grid place-items-center px-4 py-8 md:p-4 relative min-h-screen bg-background">
      <div className="w-full max-w-[800px] flex flex-col gap-4 md:gap-6 text-center font-sans px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
          <span className="text-[22px] sm:text-4xl lg:text-5xl">
            Stop Rewriting the Same
          </span>
          <br />
          <span className="italic text-primary font-serif">
            Instagram Captions
          </span>{" "}
          Every Day
        </h2>
        <p className="text-sm sm:text-lg text-muted-foreground leading-relaxed">
          Create your perfect product description template once. Fill in the
          details. Copy, paste, post. It&apos;s that simple.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-2">
          <Button asChild className="w-full sm:w-auto text-base px-6 py-5">
            <Link href="/signup">Get Started</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="w-full sm:w-auto text-base px-6 py-5"
          >
            <Link href="/login">Sign in</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
