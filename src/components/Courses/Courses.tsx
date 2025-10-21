import Button from "../../common/Button/Button";
import CourseCard from "./components/CourseCard/CourseCard";
import SearchBar from "./components/SearchBar/SearchBar";

import { ADD_NEW_COURSE_TEXT } from "../../constants";

interface CoursesProps {
    courses: Array<{
        id: string;
        title: string;
        description: string;
        creationDate: string;
        duration: number;
        authors: string[];
    }>;
    authors: Array<{
        id: string;
        name: string;
    }>;
}

function Courses({ courses, authors }: CoursesProps) {
    return (
        <>
            <SearchBar />
            {courses.map((course) => (
                <CourseCard
                    key={course.id}
                    id={course.id}
                    title={course.title}
                    description={course.description}
                    authors={course.authors}
                    duration={course.duration}
                    creationDate={course.creationDate}
                    authorsList={authors}
                />
            ))}
            <Button
                buttonText={ADD_NEW_COURSE_TEXT}
                className="primary-button"
            />
        </>
    );
}

export default Courses;
