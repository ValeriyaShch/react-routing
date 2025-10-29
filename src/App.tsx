import Courses from "./components/Courses/Courses";
import Header from "./components/Header/Header";
import { mockedAuthorsList, mockedCoursesList } from "./constants";
import EmptyCourseList from "./components/EmptyCourseList/EmptyCourseList";

import "./common/css/shared.css";
import "./common/css/reset.css";
import Registration from "./components/Registration/Registration";
import CreateCourse from "./components/CreateCourse/CreateCourse";

function App() {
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
                <Registration />
                <CreateCourse />
            </main>
        </>
    );
}

export default App;
