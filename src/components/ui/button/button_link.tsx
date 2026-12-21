import Link from "next/link";
import type { ComponentProps } from "react";
import { buttonStyles, type Variant } from "@/components/ui/button/button_styles";

export interface ButtonLinkProps extends ComponentProps<typeof Link> {
    variant?: Variant;
}

export default function ButtonLink({ variant = "primary", className, ...props }: ButtonLinkProps) {
    return <Link className={buttonStyles(variant, className)} {...props} />;
}