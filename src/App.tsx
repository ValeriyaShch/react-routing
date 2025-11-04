import Courses from "./components/Courses/Courses";
import Header from "./components/Header/Header";
import { mockedAuthorsList, mockedCoursesList } from "./constants";
import EmptyCourseList from "./components/EmptyCourseList/EmptyCourseList";
import Registration from "./components/Registration/Registration";
import Login from "./components/Login/Login";

import "./common/css/shared.css";
import "./common/css/reset.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CourseInfo from "./components/CourseInfo/CourseInfo";
import CreateCourse from "./components/CreateCourse/CreateCourse";

import { useState } from "react";

function App() {
    const [courses, setCourses] = useState(mockedCoursesList);
    const handleCreateCourse = (newCourse: any) => {
        setCourses((prev) => [...prev, newCourse]);
    };

    const token = localStorage.getItem("token");
    return (
        <BrowserRouter>
            <Header />
            <main className="container">
                <Routes>
                    <Route
                        path="/"
                        element={
                            token ? (
                                <Navigate to="/courses" replace />
                            ) : courses.length === 0 ? (
                                <EmptyCourseList />
                            ) : (
                                <Courses
                                    courses={courses}
                                    authors={mockedAuthorsList}
                                />
                            )
                        }
                    />
                    <Route path="/registration" element={<Registration />} />
                    <Route path="/login" element={<Login />} />
                    <Route
                        path="/courses"
                        element={
                            <Courses
                                courses={courses}
                                authors={mockedAuthorsList}
                            />
                        }
                    />
                    <Route path="/courses/:courseId" element={<CourseInfo />} />
                    <Route
                        path="/courses/add"
                        element={
                            <CreateCourse onCreateCourse={handleCreateCourse} />
                        }
                    />
                </Routes>
            </main>
        </BrowserRouter>
    );
}

export default App;
