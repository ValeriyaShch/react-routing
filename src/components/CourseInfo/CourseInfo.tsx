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
    title = "Course 1",
    description = "Course 1 description",
    duration = 60,
    authors = ["000000-00-000-000-00000", "1111-1111-1111-1111-111111"],
    creationDate = "01/01/2025",
    authorsList = [
        {
            id: "000000-00-000-000-00000",
            name: "name2",
        },
        {
            id: "1111-1111-1111-1111-111111",
            name: "name3",
        },
    ],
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
                    <strong>Authors:</strong>{" "}
                    {getAuthorsNames(authors) ?? "name2, name3"}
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
