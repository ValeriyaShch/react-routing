import "./Example.css";
import Button from "../../common/Button/Button";
import { getCourseDuration } from "../../helpers/getCourseDuration";
import { formatCreationDate } from "../../helpers/formatCreationDate";

import { mockedAuthorsList } from "../../constants";

interface CourseInfoProps {
    id: string;
    title: string;
    description: string;
    duration: number;
    authors: string[];
    creationDate: string;
    authorsList: Array<{
        id: string;
        name: string;
    }>;
}

function CourseInfo({
    id,
    title = "Course Title",
    description = "Course Description",
    duration = 60,
    authors = [
        "df32994e-b23d-497c-9e4d-84e4dc02882f",
        "095a1817-d45b-4ed7-9cf7-b2417bcbf748",
    ],
    creationDate = "01/01/2025",
    authorsList = mockedAuthorsList,
}: CourseInfoProps) {
    const getAuthorsNames = (authorIds: string[]): string => {
        const authorNames = authorIds
            .map((id) => authorsList.find((author) => author.id === id)?.name)
            .filter((name) => name !== undefined)
            .join(", ");

        return authorNames;
    };

    return (
        <div className="course-info">
            <h1>{title}</h1>
            <div className="course-details">
                <p>
                    <strong>ID:</strong> {id}
                </p>
                <p>
                    <strong>Duration:</strong> {getCourseDuration(duration)}
                </p>
                <p>
                    <strong>Created:</strong> {formatCreationDate(creationDate)}
                </p>
                <p>
                    <strong>Authors:</strong> {getAuthorsNames(authors)}
                </p>
            </div>
            <div className="course-description">
                <h2>Description</h2>
                <p>{description}</p>
            </div>
            <Button buttonText="BACK" />
        </div>
    );
}

export default CourseInfo;
// Реекспорт для тестів
export { getCourseDuration } from "../../helpers/getCourseDuration";
export { formatCreationDate } from "../../helpers/formatCreationDate";
