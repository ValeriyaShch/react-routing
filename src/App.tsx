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
import PrivateRoute from "./components/PrivateRoute/PrivateRoute";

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
                            <PrivateRoute>
                                <Courses
                                    courses={courses}
                                    authors={mockedAuthorsList}
                                />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/courses/:courseId"
                        element={
                            <PrivateRoute>
                                <CourseInfo />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/courses/add"
                        element={
                            <PrivateRoute>
                                <CreateCourse
                                    onCreateCourse={handleCreateCourse}
                                />
                            </PrivateRoute>
                        }
                    />
                </Routes>
            </main>
        </BrowserRouter>
    );
}

export default App;
