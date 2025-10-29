interface ButtonProps {
    buttonText?: string;
    onClick?: () => void;
    className?: string;
    children?: React.ReactNode;
    type?: "button" | "submit" | "reset";
}

function Button({
    buttonText,
    onClick,
    className,
    children,
    type = "button",
}: ButtonProps) {
    return (
        <button type={type} onClick={onClick} className={className}>
            {children || buttonText}
        </button>
    );
}

export default Button;
