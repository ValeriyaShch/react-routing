import Button from "../../common/Button/Button";

import "./authorItem.css";

interface AuthorItemProps {
    id: string;
    name: string;
    onAdd?: (id: string) => void;
    onDelete: (id: string) => void;
    showAddButton?: boolean;
}

function AuthorItem({
    id,
    name,
    onAdd,
    onDelete,
    showAddButton = false,
}: AuthorItemProps) {
    return (
        <li data-id={id} className="author-item">
            <span className="author-name">{name}</span>
            {showAddButton && onAdd && (
                <Button
                    buttonText="Add author"
                    onClick={() => onAdd(id)}
                    className="add-button"
                />
            )}
            <Button onClick={() => onDelete(id)} className="delete-button">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="11"
                    height="12"
                    fill="none"
                >
                    <path
                        stroke="#333E48"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M10.5 2.906a55.088 55.088 0 0 0-5.428-.271c-1.072 0-2.144.054-3.217.163L.75 2.905m2.98-.547.118-.71C3.935 1.135 4 .75 4.915.75h1.42c.915 0 .985.406 1.067.905l.119.704m1.814 2.258-.352 5.455c-.06.85-.108 1.511-1.62 1.511H3.887c-1.511 0-1.56-.66-1.62-1.51l-.351-5.456M4.72 8.604h1.804M4.271 6.438h2.708"
                    />
                </svg>
            </Button>
        </li>
    );
}

export default AuthorItem;
