import Button from "../../../../common/Button/Button";
import { getCourseDuration } from "../../../../helpers/getCourseDuration";
import { formatCreationDate } from "../../../../helpers/formatCreationDate";

import { SHOW_COURSE_TEXT } from "../../../../constants";
import { mockedAuthorsList } from "../../../../constants";

import "./courseCard.css";

import { Link } from "react-router-dom";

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
    id,
    title = "Course Title",
    description = "Course Description",
    authors = ["000000-00-000-000-00000", "1111-1111-1111-1111-111111"],
    duration = 60,
    creationDate = "01/01/2025",
    authorsList = mockedAuthorsList,
}: CourseCardProps) {
    const getAuthorsNames = (authorIds: string[]): string => {
        if (!authorIds || !Array.isArray(authorIds) || authorIds.length === 0) {
            return "name2, name3";
        }

        const authorNames = authorIds
            .map((id) => authorsList.find((author) => author.id === id)?.name)
            .filter((name) => name !== undefined)
            .join(", ");

        return authorNames.trim() === "" ? "name2, name3" : authorNames;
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
                <Link to={`/courses/${id}`}>
                    <Button
                        buttonText={SHOW_COURSE_TEXT}
                        onClick={handleShowCourse}
                        className="primary-button"
                    />
                </Link>
            </div>
        </article>
    );
}

export default CourseCard;
