import Image from "next/image";
import heroImg from "@/app/hero.png";
import ButtonLink from "@/components/ui/button/button_link";
import { SECTION } from "@/lib/sections";

export default function Hero() {
    return (
        <div className="relative flex min-h-dvh flex-col items-center justify-center px-4 text-center">
            <Image
                src={heroImg}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover"
            />
            <div className="absolute inset-0 bg-black/60" aria-hidden="true" />

            <div className="relative z-10 flex max-w-3xl flex-col items-center gap-6">
                <h1 className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-white">
                    Equis Consulting
                </h1>
                {/* A tagline is supporting text for the h1, not a new section heading. */}
                <p className="text-balance text-[clamp(1rem,3vw,2rem)] text-gray-300">
                    Leading innovation in cyber security since 1997.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4">
                    <ButtonLink href={`#${SECTION.pricing}`} variant="primary">
                        View pricing
                    </ButtonLink>
                    <ButtonLink href={`#${SECTION.quiz}`} variant="secondary">
                        Take the quiz
                    </ButtonLink>
                </div>
            </div>
        </div>
    );
}