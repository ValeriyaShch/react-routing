import Button from "../../common/Button/Button";

import "./authorItem.css";

interface AuthorItemProps {
    id: string;
    name: string;
    onButtonClick?: (id: string) => void;
    onDelete: (id: string) => void;
    showAddButton?: boolean;
}

function AuthorItem({
    id = "1",
    name = "John Doe",
    onButtonClick,
    onDelete,
    showAddButton = false,
}: AuthorItemProps) {
    return (
        <li data-id={id} className="author-item">
            <span className="author-name">{name}</span>
            {onButtonClick && (
                <Button
                    buttonText="Add author"
                    onClick={() => onButtonClick(id)}
                    className="add-button"
                />
            )}
            <Button
                buttonText={showAddButton ? "Delete author" : "Remove author"}
                onClick={() => onDelete(id)}
                className="delete-button"
            />
        </li>
    );
}

export default AuthorItem;
