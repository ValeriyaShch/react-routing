interface ButtonProps {
    buttonText: string;
    onClick?: () => void;
    className?: string;
}

function Button({ buttonText, onClick, className }: ButtonProps) {
    return (
        <button onClick={onClick} className={className}>
            {buttonText}
        </button>
    );
}

export default Button;
