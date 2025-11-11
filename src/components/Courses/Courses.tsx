import Button from "../../common/Button/Button";
import CourseCard from "./components/CourseCard/CourseCard";
import SearchBar from "./components/SearchBar/SearchBar";

import { mockedCoursesList, mockedAuthorsList } from "../../constants";

import { Link } from "react-router-dom";

interface CoursesProps {
    courses?: Array<{
        id: string;
        title: string;
        description: string;
        creationDate: string;
        duration: number;
        authors: string[];
    }>;
    authors?: Array<{
        id: string;
        name: string;
    }>;
}

function Courses({
    courses = mockedCoursesList,
    authors = mockedAuthorsList,
}: CoursesProps) {
    return (
        <>
            <SearchBar />
            <Link to="/courses/add">
                <Button buttonText="CREATE COURSE" className="primary-button" />
            </Link>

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
        </>
    );
}

export default Courses;
