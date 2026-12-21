import type { ButtonHTMLAttributes } from "react";
import "./Button.scss";

export const Button = ({
    children,
    className = "",
    type = "button",
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) => {
    return (
        <button type={ type } className={ `button ${className}`.trim() } { ...props }>
            { children }
        </button>
    );
};