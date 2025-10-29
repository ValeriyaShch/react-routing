import Button from "../../common/Button/Button";

interface AuthorItemProps {
    id: string;
    name: string;
    onAdd?: (id: string) => void;
    onDelete: (id: string) => void;
}

function AuthorItem({ id, name, onAdd, onDelete }: AuthorItemProps) {
    return (
        <li data-id={id}>
            <span className="author-name">{name}</span>
            <Button
                buttonText="+"
                onClick={() => onAdd?.(id)}
                className="add-button"
            />
            <Button onClick={() => onDelete(id)} className="delete-button">
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                >
                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
                </svg>
            </Button>
        </li>
    );
}

export default AuthorItem;
