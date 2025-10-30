import Courses from "./components/Courses/Courses";
import Header from "./components/Header/Header";
import { mockedAuthorsList, mockedCoursesList } from "./constants";
import EmptyCourseList from "./components/EmptyCourseList/EmptyCourseList";

import "./common/css/shared.css";
import "./common/css/reset.css";
// import CreateCourse from "./components/CreateCourse/CreateCourse";

// import { useState } from "react";

function App() {
    // const [courses, setCourses] = useState(mockedCoursesList);
    // const handleCreateCourse = (newCourse: any) => {
    //     setCourses((prev) => [...prev, newCourse]);
    // };
    return (
        <>
            <Header />
            <main className="container">
                {mockedCoursesList.length === 0 ? (
                    <EmptyCourseList />
                ) : (
                    <Courses
                        courses={mockedCoursesList}
                        authors={mockedAuthorsList}
                    />
                )}
            </main>
        </>
    );
}

export default App;
