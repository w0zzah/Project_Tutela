import ButtonLink from "@/components/ui/button/button_link";
import type { Variant } from "@/components/ui/button/button_styles";
import { SECTION } from "@/lib/sections";

interface Plan {
    id: string;
    name: string;
    summary: string;
    price: string;
    features: string[];
    cta: { label: string; href: string; variant: Variant };
}

// TODO: placeholder copy and prices. Replace with real content.
const plans: Plan[] = [
    {
        id: "free",
        name: "Free assessment",
        summary: "Find out where you stand in about ten minutes.",
        price: "$0",
        features: ["20 plain-language questions", "Instant score", "Basic summary of your risks"],
        cta: { label: "Take the quiz", href: `#${SECTION.quiz}`, variant: "primary" },
    },
    {
        id: "standard",
        name: "Standard assessment",
        summary: "A consultant reviews your answers and your setup.",
        price: "$490",
        features: ["Everything in Free", "One-hour review call", "Prioritised action list"],
        cta: { label: "Contact us", href: `#${SECTION.contact}`, variant: "secondary" },
    },
    {
        id: "full",
        name: "Full assessment",
        summary: "A complete review of your systems, people and processes.",
        price: "$2,400",
        features: ["Everything in Standard", "On-site or remote testing", "Written report and follow-up"],
        cta: { label: "Contact us", href: `#${SECTION.contact}`, variant: "secondary" },
    },
];

/**
 * Renders the plans from data. To add or edit a plan you change the array above,
 * not the markup. The section's <h2> lives in page.tsx, so plan names are <h3>.
 */
export default function PricingGrid() {
    return (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {plans.map((plan) => (
                <article
                    key={plan.id}
                    aria-labelledby={`plan-${plan.id}`}
                    // flex-col + mt-auto on the button keeps CTAs aligned across cards
                    className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6"
                >
                    <h3 id={`plan-${plan.id}`} className="text-2xl font-bold text-gray-900">
                        {plan.name}
                    </h3>
                    <p className="text-gray-700">{plan.summary}</p>
                    <p className="text-3xl font-bold text-gray-900">{plan.price}</p>
                    <ul className="list-disc space-y-1 pl-5 text-gray-800">
                        {plan.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                        ))}
                    </ul>
                    <ButtonLink href={plan.cta.href} variant={plan.cta.variant} className="mt-auto">
                        {plan.cta.label}
                    </ButtonLink>
                </article>
            ))}
        </div>
    );
}