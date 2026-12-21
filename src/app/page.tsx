import Navbar from "@/components/ui/navbar";
import Hero from "@/components/structure/hero";
import PricingGrid from "@/components/structure/pricing_grid";
import { SECTION } from "@/lib/sections";
/**
 * Home page.
 *
 * Author: Conrad Wilson (w0zzah)
 * Created: 14/12/2026
 * Last Updated: 21/12/2026
 *
 * Notes:
 * Section ID's are gathered from @/lib/sections.ts
 * Next steps are to flesh out the sections with real content
 * */
export default function Homepage() {
    return (
        <div className="min-h-dvh bg-slate-50">
            <Navbar />

            <main>
                <section id={SECTION.home}>
                    <Hero />
                </section>

                <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-12">

                    {/* offsets nav jumps so headers arent covered */}
                    <section id={SECTION.quiz} aria-labelledby="quiz-heading" className="scroll-mt-20">

                        <h2 id="quiz-heading" className="text-2xl font-bold text-gray-900">
                            Find the right service
                        </h2>
                        {/* TODO: quiz component */}
                    </section>

                    <section id={SECTION.pricing} aria-labelledby="pricing-heading" className="scroll-mt-20">
                        <h2 id="pricing-heading" className="mb-6 text-2xl font-bold text-gray-900">
                            Pricing
                        </h2>
                        <PricingGrid />
                    </section>

                    <section id={SECTION.faqs} aria-labelledby="faqs-heading" className="scroll-mt-20">
                        <h2 id="faqs-heading" className="text-2xl font-bold text-gray-900">
                            Frequently asked questions
                        </h2>
                        {/* TODO: FAQ content */}
                    </section>

                    <section id={SECTION.contact} aria-labelledby="contact-heading" className="scroll-mt-20">
                        <h2 id="contact-heading" className="text-2xl font-bold text-gray-900">
                            Contact us
                        </h2>
                        {/* TODO: contact form or details */}
                    </section>
                </div>
            </main>
        </div>
    );
}