"use client";

import { useEffect, useState } from "react";
import Button from "@/components/ui/button/button";
import { cn } from "@/lib/cn";
import { navLinks, type SectionId } from "@/lib/sections";

function useActiveSection(): SectionId {
    const [active, setActive] = useState<SectionId>(navLinks[0].id);

    useEffect(() => {
        const elements = navLinks
            .map(({ id }) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null);

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) setActive(entry.target.id as SectionId);
                }
            },
            { rootMargin: "-40% 0px -55% 0px" },
        );

        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect(); // cleanup: no leaked observers
    }, []);

    return active;
}

const linkClass = (isActive: boolean) =>
    cn(
        "rounded px-2 py-1 transition-colors hover:text-brand",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
        isActive && "font-semibold text-brand",
    );

export default function NavLinks() {
    const active = useActiveSection();
    const [open, setOpen] = useState(false);

    // Close the mobile menu with Escape.
    useEffect(() => {
        if (!open) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [open]);

    return (
        <>
            {/* For wider screen width (laptop, ipad, etc. */}
            <ul className="hidden items-center gap-4 text-lg md:flex">
                {navLinks.map(({ id, label }) => (
                    <li key={id}>
                        <a
                            href={`#${id}`}
                            aria-current={active === id ? "location" : undefined}
                            className={linkClass(active === id)}
                        >
                            {label}
                        </a>
                    </li>
                ))}
            </ul>

            {/* For mobile: Replaced norman banner with dropdown */}
            <Button
                variant="ghost"
                className="md:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((o) => !o)}
            >
                {open ? "Close" : "Menu"}
            </Button>

            {open && (
                <ul
                    id="mobile-menu"
                    className="absolute inset-x-0 top-full flex flex-col gap-1 border-t border-gray-200 bg-slate-100 p-4 text-lg md:hidden"
                >
                    {navLinks.map(({ id, label }) => (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                aria-current={active === id ? "location" : undefined}
                                className={cn(linkClass(active === id), "block")}
                                onClick={() => setOpen(false)}
                            >
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </>
    );
}