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
            <Button
                buttonText="Delete author"
                onClick={() => onDelete(id)}
                className="delete-button"
            />
        </li>
    );
}

export default AuthorItem;
