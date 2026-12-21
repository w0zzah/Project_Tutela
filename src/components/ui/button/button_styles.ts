import { cn } from "@/lib/cn";

export type Variant = "primary" | "secondary" | "ghost" | "toggle";

/**
 * Styles shared by every variant.
 *
 * - inline-flex + items/justify-center: keeps icon+text aligned and makes
 *   vertical padding behave on both <button> and <a>.
 * - focus-visible:outline-current: a keyboard-only focus ring that uses the
 *   element's own text colour, so it is visible on light AND dark backgrounds.
 * - disabled:pointer-events-none: disabled buttons ignore hover, so no hover
 *   style can suggest they are clickable. (Don't use `enabled:hover:` here:
 *   the :enabled pseudo-class never matches <a>, which would break ButtonLink.)
 */
export const base =
    "inline-flex items-center justify-center rounded-lg px-4 py-2 font-semibold " +
    "transition-colors " +
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current " +
    "disabled:pointer-events-none disabled:opacity-50";

export const variants: Record<Variant, string> = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
    // No background until hovered: for low-emphasis actions like navbar links.
    ghost: "bg-transparent text-gray-900 hover:bg-gray-900/10",
    // Pair with aria-pressed={isOn} on the element.
    toggle:
        "border border-gray-300 bg-white text-gray-900 hover:border-gray-900 " +
        "aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:font-bold aria-pressed:text-white",
};

/** Build the final class string for a given variant + caller overrides. */
export function buttonStyles(variant: Variant = "primary", className?: string) {
    // className goes last so callers can override anything above.
    return cn(base, variants[variant], className);
}
