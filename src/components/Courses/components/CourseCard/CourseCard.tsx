import Button from "../../../../common/Button/Button";
import { getCourseDuration } from "../../../../helpers/getCourseDuration";
import { formatCreationDate } from "../../../../helpers/formatCreationDate";

import { SHOW_COURSE_TEXT } from "../../../../constants";

import "./courseCard.css";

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

interface CourseCardProps {
    id: string;
    title: string;
    description: string;
    authors: string[];
    duration: number;
    creationDate: string;
    authorsList: Array<{
        id: string;
        name: string;
    }>;
}

function CourseCard({
    title = "Course Title",
    description = "Course Description",
    authors = [
        "27cc3006-e93a-4748-8ca8-cf5a590426a0",
        "f762978b-61eb-4096-812b-ebde22838167",
    ],
    duration = 60,
    creationDate = "01/01/2025",
    authorsList = mockedAuthorsList,
}: CourseCardProps) {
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

    const handleShowCourse = () => {
        console.log(`Show course: ${title}`);
    };

    return (
        <article className="course-card">
            <div>
                <h1 className="course-card-title">{title}</h1>
                <p className="course-card-desc">{description}</p>
            </div>
            <div>
                <p className="course-card-info course-card-authors">
                    Authors:{" "}
                    <span className="course-card-value">
                        {getAuthorsNames(authors)}
                    </span>
                </p>
                <p className="course-card-info">
                    Duration:{" "}
                    <span className="course-card-value">
                        {getCourseDuration(duration)}
                    </span>
                </p>
                <p className="course-card-info">
                    Created:{" "}
                    <span className="course-card-value">
                        {formatCreationDate(creationDate)}
                    </span>
                </p>
                <Button
                    buttonText={SHOW_COURSE_TEXT}
                    onClick={handleShowCourse}
                    className="primary-button"
                />
            </div>
        </article>
    );
}

export default CourseCard;
