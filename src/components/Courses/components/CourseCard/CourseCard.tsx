import Button from "../../../../common/Button/Button";
import { getCourseDuration } from "../../../../helpers/getCourseDuration";
import { formatCreationDate } from "../../../../helpers/formatCreationDate";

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
    title,
    description,
    authors,
    duration,
    creationDate,
    authorsList,
}: CourseCardProps) {
    const getAuthorsNames = (authorIds: string[]): string => {
        const authorNames = authorIds
            .map((id) => authorsList.find((author) => author.id === id)?.name)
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
                <h1>{title}</h1>
                <p>{description}</p>
            </div>
            <div>
                <p>Authors: {getAuthorsNames(authors)}</p>
                <p>Duration: {getCourseDuration(duration)}</p>
                <p>Created: {formatCreationDate(creationDate)}</p>
                <Button buttonText="SHOW COURSE" onClick={handleShowCourse} />
            </div>
        </article>
    );
}

export default CourseCard;
