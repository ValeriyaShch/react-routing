import Courses from "./components/Courses/Courses";
import Header from "./components/Header/Header";
import { mockedAuthorsList, mockedCoursesList } from "./constants";
import EmptyCourseList from "./components/EmptyCourseList/EmptyCourseList";

function App() {
    return (
        <>
            <Header />
            <main>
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
