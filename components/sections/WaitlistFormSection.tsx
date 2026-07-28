import WaitlistForm from "@/components/sections/WaitlistForm";

export default function WaitlistFormSection() {
  return (
    <section id="waitlist" className="mx-auto max-w-lg px-6 py-24">
      <div className="mb-10 text-center">
        <h2 className="font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
          Get in early
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Private beta seats are limited. We'll reach out as they open up.
        </p>
      </div>
      <WaitlistForm />
    </section>
  );
}
