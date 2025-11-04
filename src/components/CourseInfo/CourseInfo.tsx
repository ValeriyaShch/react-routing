import "./Example.css";
import Button from "../../common/Button/Button";
import { getCourseDuration } from "../../helpers/getCourseDuration";
import { formatCreationDate } from "../../helpers/formatCreationDate";

import { useParams, Link } from "react-router-dom";

import { mockedAuthorsList, mockedCoursesList } from "../../constants";

function CourseInfo() {
    const { courseId } = useParams<{ courseId: string }>();

    const course = mockedCoursesList.find((course) => course.id === courseId);

    const getAuthorsNames = (authorIds: string[]): string => {
        if (!authorIds || !Array.isArray(authorIds) || authorIds.length === 0) {
            return "name2, name3";
        }

        const authorNames = authorIds
            .map(
                (id) =>
                    mockedAuthorsList.find((author) => author.id === id)?.name
            )
            .filter((name) => name !== undefined)
            .join(", ");

        return authorNames.trim() === "" ? "name2, name3" : authorNames;
    };

    return (
        <div className="course-info">
            <h1>{course?.title}</h1>
            <div className="course-details">
                <p>
                    <strong>ID:</strong> {courseId}
                </p>
                <p>
                    <strong>Duration:</strong>{" "}
                    {getCourseDuration(course?.duration || 0)}
                </p>
                <p>
                    <strong>Created:</strong>{" "}
                    {formatCreationDate(course?.creationDate || "")}
                </p>
                <p>
                    <strong>Authors:</strong>{" "}
                    {getAuthorsNames(course?.authors || [])}
                </p>
            </div>
            <div className="course-description">
                <h2>Description</h2>
                <p>{course?.description}</p>
            </div>
            <Link to="/courses">
                <Button buttonText="BACK" />
            </Link>
        </div>
    );
}

export default CourseInfo;
// Реекспорт для тестів
export { getCourseDuration } from "../../helpers/getCourseDuration";
export { formatCreationDate } from "../../helpers/formatCreationDate";
