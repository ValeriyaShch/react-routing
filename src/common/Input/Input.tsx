import "./input.css";

interface InputProps {
    labelText: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholderText?: string;
    className?: string;
    id: string;
    type: string;
    value?: string;
    name: string;
}

function Input({
    labelText,
    onChange,
    className,
    type,
    id,
    placeholderText,
    value,
    name,
}: InputProps) {
    return (
        <div className="input-group">
            <label htmlFor={id}>{labelText}</label>
            <input
                id={id}
                type={type}
                className={className}
                placeholder={placeholderText}
                onChange={onChange}
                value={value}
                name={name}
            />
        </div>
    );
}

export default Input;
