import type { ButtonHTMLAttributes } from "react";
import { buttonStyles, type Variant } from "@/components/ui/button/button_styles";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
}
/**
 * `variant` and `className` are consumed here; everything else
 * (onClick, disabled, aria-*, children, ...) is forwarded to the DOM element.
 */
export default function Button({
                                   variant = "primary",
                                   className,
                                   type = "button",
                                   ...props
                               }: ButtonProps) {
    return <button type={type} className={buttonStyles(variant, className)} {...props} />;
}