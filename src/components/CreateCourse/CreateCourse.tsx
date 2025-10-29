import Input from "../../common/Input/Input";
import Button from "../../common/Button/Button";

import { useState, useEffect } from "react";
import AuthorItem from "../AuthorItem/AuthorItem";
import generateId from "../../helpers/generateId";
import {
    CREATE_AUTHOR_TEXT,
    CREATE_COURSE_TEXT,
    CANCEL_TEXT,
} from "../../constants";

import "./createcourse.css";

interface Author {
    id: string;
    name: string;
}

interface CreateCourseProps {
    onCreateCourse: (course: any) => void;
    onCancel?: () => void;
}

function CreateCourse({ onCreateCourse, onCancel }: CreateCourseProps) {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        duration: "",
        authorName: "",
    });

    const [errors, setErrors] = useState({
        title: "",
        description: "",
        duration: "",
        authorName: "",
    });

    const [allAuthors, setAllAuthors] = useState<Author[]>([
        { id: generateId(), name: "John Doe" },
        { id: generateId(), name: "Author Two" },
    ]);

    const [courseAuthors, setCourseAuthors] = useState<Author[]>([]);
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        if (isSubmitted) {
            setFormData({
                title: "",
                description: "",
                duration: "",
                authorName: "",
            });
            setCourseAuthors([]);
            setErrors({
                title: "",
                description: "",
                duration: "",
                authorName: "",
            });
            setIsSubmitted(false);
        }
    }, [isSubmitted]);

    const formatDuration = (minutes: string): string => {
        const mins = parseInt(minutes) || 0;

        if (mins === 0) return "00:00";

        const hours = Math.floor(mins / 60);
        const remainingMins = mins % 60;

        const formattedHours = hours.toString().padStart(2, "0");
        const formattedMins = remainingMins.toString().padStart(2, "0");

        return `${formattedHours}:${formattedMins}`;
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        if (name === "duration") {
            if (!/^\d*$/.test(value)) {
                return;
            }

            const numValue = parseInt(value);
            if (value !== "" && (isNaN(numValue) || numValue <= 0)) {
                return;
            }
        }

        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        if (errors[name as keyof typeof errors]) {
            setErrors((prev) => ({
                ...prev,
                [name]: "",
            }));
        }
    };

    const handleCreateAuthor = () => {
        if (formData.authorName.trim() === "") {
            setErrors((prev) => ({
                ...prev,
                authorName: "Author name is required",
            }));
            return;
        }

        if (formData.authorName.trim().length < 2) {
            setErrors((prev) => ({
                ...prev,
                authorName: "Author name should be at least 2 characters",
            }));
            return;
        }

        const newAuthor: Author = {
            id: generateId(),
            name: formData.authorName.trim(),
        };

        setAllAuthors((prev) => [...prev, newAuthor]);
        setFormData((prev) => ({ ...prev, authorName: "" }));
        setErrors((prev) => ({ ...prev, authorName: "" }));
    };

    const handleAddAuthorToCourse = (authorId: string) => {
        const author = allAuthors.find((a) => a.id === authorId);
        if (author) {
            setCourseAuthors((prev) => [...prev, author]);
            setAllAuthors((prev) => prev.filter((a) => a.id !== authorId));
        }
    };

    const handleRemoveAuthorFromCourse = (authorId: string) => {
        const author = courseAuthors.find((a) => a.id === authorId);
        if (author) {
            setAllAuthors((prev) => [...prev, author]);
            setCourseAuthors((prev) => prev.filter((a) => a.id !== authorId));
        }
    };

    const handleDeleteAuthor = (authorId: string) => {
        setAllAuthors((prev) => prev.filter((a) => a.id !== authorId));
    };

    const handleCancel = () => {
        // Очистити форму
        setFormData({
            title: "",
            description: "",
            duration: "",
            authorName: "",
        });
        setCourseAuthors([]);
        setErrors({
            title: "",
            description: "",
            duration: "",
            authorName: "",
        });

        if (onCancel) {
            onCancel();
        }
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();

        const newErrors = {
            title:
                formData.title.trim() === "" || formData.title.trim().length < 2
                    ? "Title is required and should be at least 2 characters"
                    : "",
            description:
                formData.description.trim() === "" ||
                formData.description.trim().length < 2
                    ? "Description is required and should be at least 2 characters"
                    : "",
            duration:
                formData.duration.trim() === "" ||
                parseInt(formData.duration) <= 0
                    ? "Duration is required and should be greater than 0"
                    : "",
            authorName: "",
        };

        setErrors(newErrors);

        const hasErrors = Object.values(newErrors).some(
            (error) => error !== ""
        );

        if (hasErrors) {
            return;
        }

        const newCourse = {
            id: generateId(),
            title: formData.title.trim(),
            description: formData.description.trim(),
            creationDate: new Date().toLocaleDateString("en-US"),
            duration: parseInt(formData.duration),
            authors: courseAuthors.map((author) => author.id),
        };

        onCreateCourse(newCourse);

        // Замість прямого очищення, встановити флаг
        setIsSubmitted(true);

        console.log("Course created with data:", newCourse);
    };

    return (
        <>
            <h1 className="create-course-title">Course edit/create page</h1>
            <form onSubmit={handleSubmit}>
                <div className="create-course-container">
                    <h2 className="create-course-subtitle">Main Info</h2>
                    <div className="create-course-input-container">
                        <Input
                            labelText="Title"
                            id="title"
                            name="title"
                            type="text"
                            value={formData.title}
                            onChange={handleChange}
                            hasError={!!errors.title}
                        />
                        {errors.title && (
                            <span className="error-message">
                                {errors.title}
                            </span>
                        )}
                    </div>
                    <div className="create-course-input-container">
                        <label
                            htmlFor="description"
                            className="create-course-desc-label"
                        >
                            Description
                        </label>
                        <textarea
                            name="description"
                            id="description"
                            value={formData.description}
                            onChange={handleChange}
                            className={`create-course-desc-field ${
                                errors.description ? "input-error" : ""
                            }`}
                        ></textarea>
                        {errors.description && (
                            <span className="error-message">
                                {errors.description}
                            </span>
                        )}
                    </div>
                    <h2 className="create-course-subtitle">Duration</h2>
                    <div className="create-course-duration-container">
                        <div className="create-course-input-container">
                            <Input
                                labelText="Duration"
                                id="duration"
                                name="duration"
                                type="text"
                                value={formData.duration}
                                onChange={handleChange}
                                hasError={!!errors.duration}
                            />
                            {errors.duration && (
                                <span className="error-message">
                                    {errors.duration}
                                </span>
                            )}
                        </div>

                        <div className="create-course-time">
                            <span className="duration-numbers">
                                {formatDuration(formData.duration)} hours
                            </span>
                        </div>
                    </div>

                    <div className="create-authors-container">
                        <div className="create-course-input-container">
                            <h2 className="create-course-subtitle author-legend">
                                Authors
                            </h2>
                            <div className="author-input-row">
                                <div className="create-course-input-container">
                                    <Input
                                        labelText="Author Name"
                                        id="authorName"
                                        name="authorName"
                                        type="text"
                                        value={formData.authorName}
                                        onChange={handleChange}
                                        hasError={!!errors.authorName}
                                    />
                                    {errors.authorName && (
                                        <span className="error-message">
                                            {errors.authorName}
                                        </span>
                                    )}
                                </div>
                                <Button
                                    buttonText={CREATE_AUTHOR_TEXT}
                                    onClick={handleCreateAuthor}
                                    className="primary-button"
                                />
                            </div>
                        </div>
                        <div>
                            <h3 className="create-course-subtitle course-authors-title">
                                Course Authors
                            </h3>
                            {courseAuthors.length === 0 ? (
                                <p className="author-empty-list">
                                    author list is empty
                                </p>
                            ) : (
                                <ul>
                                    {courseAuthors.map((author) => (
                                        <AuthorItem
                                            key={author.id}
                                            id={author.id}
                                            name={author.name}
                                            onDelete={
                                                handleRemoveAuthorFromCourse
                                            }
                                            showAddButton={false}
                                        />
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>

                    <div>
                        <h3 className="authors-list-title">Authors List</h3>
                        {allAuthors.length === 0 ? (
                            <p className="author-empty-list">
                                Author list is empty
                            </p>
                        ) : (
                            <ul>
                                {allAuthors.map((author) => (
                                    <AuthorItem
                                        key={author.id}
                                        id={author.id}
                                        name={author.name}
                                        onButtonClick={handleAddAuthorToCourse}
                                        onDelete={handleDeleteAuthor}
                                        showAddButton={true}
                                    />
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
                <div className="create-course-actions">
                    <Button
                        buttonText={CANCEL_TEXT}
                        onClick={handleCancel}
                        className="primary-button"
                        type="button"
                    />
                    <Button
                        buttonText={CREATE_COURSE_TEXT}
                        className="primary-button"
                        type="submit"
                    />
                </div>
            </form>
        </>
    );
}

export default CreateCourse;
