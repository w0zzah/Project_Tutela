import NavLinks from "./nav_links";
import ButtonLink from "@/components/ui/button/button_link";
import { SECTION } from "@/lib/sections";

/**
 * Server Component.
 *
 * Only <NavLinks /> is a client component, because it is the
 * only part that needs state (active section, mobile menu).
 */
export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 bg-slate-100/80 backdrop-blur-xs">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                <a href={`#${SECTION.home}`} className="text-xl font-bold">
                    Equis Consulting
                </a>

                <nav aria-label="Primary" className="flex items-center gap-2 md:gap-4">
                    <NavLinks />
                    <ButtonLink href={`#${SECTION.contact}`} variant="ghost" className="font-bold">
                        Contact
                    </ButtonLink>
                </nav>
            </div>
        </header>
    );
}