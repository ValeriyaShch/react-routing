import "./Example.css";
import Button from "../../common/Button/Button";
import { getCourseDuration } from "../../helpers/getCourseDuration";
import { formatCreationDate } from "../../helpers/formatCreationDate";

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
    title,
    description,
    duration,
    authors,
    creationDate,
    authorsList,
}: CourseInfoProps) {
    const getAuthorsNames = (authorIds: string[]): string => {
        const authorNames = authorIds
            .map((id) => authorsList.find((author) => author.id === id)?.name)
            .filter((name) => name !== undefined)
            .join(", ");

        return authorNames;
    };

    const handleBackToCourses = () => {
        console.log("Back to courses");
    };

    return (
        <div className="course-info">
            <Button
                buttonText="< Back to courses"
                onClick={handleBackToCourses}
            />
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
        </div>
    );
}

export default CourseInfo;
// Реекспорт для тестів
export { getCourseDuration } from "../../helpers/getCourseDuration";
export { formatCreationDate } from "../../helpers/formatCreationDate";
