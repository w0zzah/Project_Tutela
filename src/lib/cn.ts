import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 *  Helps resolve Tailwind conflicts, LAST conflicting class wins:
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}