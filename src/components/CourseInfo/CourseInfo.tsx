import "./Example.css";
import Button from "../../common/Button/Button";
import { getCourseDuration } from "../../helpers/getCourseDuration";
import { formatCreationDate } from "../../helpers/formatCreationDate";

export const mockedAuthorsList = [
    {
        id: "27cc3006-e93a-4748-8ca8-cf5a590426a0",
        name: "name2",
    },
    {
        id: "f762978b-61eb-4096-812b-ebde22838167",
        name: "name3",
    },
];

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
    authors = [
        "27cc3006-e93a-4748-8ca8-cf5a590426a0",
        "f762978b-61eb-4096-812b-ebde22838167",
    ],
    creationDate = "01/01/2025",
    authorsList = mockedAuthorsList,
}: CourseInfoProps) {
    const getAuthorsNames = (authorIds: string[]): string => {
        const authorsData =
            authorsList && authorsList.length > 0
                ? authorsList
                : mockedAuthorsList;

        const authorNames = authorIds
            .map((id) => authorsData.find((author) => author.id === id)?.name)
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
