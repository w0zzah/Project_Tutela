import type { ButtonHTMLAttributes } from "react";

export default function Button({ onClick, children, disabled=false, type="button"}){
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`bg-gray-100`}
        >
            {children}
        </button>
    );
}