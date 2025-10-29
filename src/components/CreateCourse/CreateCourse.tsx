import Input from "../../common/Input/Input";
import Button from "../../common/Button/Button";

import { useState } from "react";
import AuthorItem from "../AuthorItem/AuthorItem";
import generateId from "../../helpers/generateId";

import "./createcourse.css";

interface Author {
    id: string;
    name: string;
}

function CreateCourse() {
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
        { id: generateId(), name: "Author One" },
        { id: generateId(), name: "Author Two" },
    ]);

    const [courseAuthors, setCourseAuthors] = useState<Author[]>([]);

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
                authorName: "Author name must be at least 2 characters",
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

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();

        const newErrors = {
            title:
                formData.title.trim() === ""
                    ? "Title is required"
                    : formData.title.trim().length < 2
                    ? "Title must be at least 2 characters"
                    : "",
            description:
                formData.description.trim() === ""
                    ? "Description is required"
                    : formData.description.trim().length < 2
                    ? "Description must be at least 2 characters"
                    : "",
            duration:
                formData.duration.trim() === "" ||
                parseInt(formData.duration) <= 0
                    ? "Duration is required"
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

        setFormData({
            title: "",
            description: "",
            duration: "",
            authorName: "",
        });
        setCourseAuthors([]);
        console.log("Course created with data:", formData);
    };

    return (
        <>
            <h1 className="create-course-title">Course edit/create page</h1>
            <form onSubmit={handleSubmit}>
                <div className="create-course-container">
                    <legend className="create-course-subtitle">
                        Main Info
                    </legend>
                    <div className="create-course-input-container">
                        <Input
                            labelText="Title"
                            id="title"
                            name="title"
                            type="text"
                            value={formData.title}
                            onChange={handleChange}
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
                            className="create-course-desc-field"
                        ></textarea>
                        {errors.description && (
                            <span className="error-message">
                                {errors.description}
                            </span>
                        )}
                    </div>
                    <legend className="create-course-subtitle">Duration</legend>
                    <div className="create-course-duration-container">
                        <div className="create-course-input-container">
                            <Input
                                labelText="Duration"
                                id="duration"
                                name="duration"
                                type="text"
                                value={formData.duration}
                                onChange={handleChange}
                            />
                            {errors.duration && (
                                <span className="error-message">
                                    {errors.duration}
                                </span>
                            )}
                        </div>

                        <div className="create-course-time">
                            <span className="duration-numbers">
                                {formatDuration(formData.duration)}
                            </span>
                            <span className="duration-text"> hours</span>
                        </div>
                    </div>

                    <div className="create-authors-container">
                        <div className="create-course-input-container">
                            <legend className="create-course-subtitle">
                                Authors
                            </legend>
                            <div className="author-input-row">
                                <div className="create-course-input-container">
                                    <Input
                                        labelText="Author Name"
                                        id="authorName"
                                        name="authorName"
                                        type="text"
                                        value={formData.authorName}
                                        onChange={handleChange}
                                    />
                                    {errors.authorName && (
                                        <span className="error-message">
                                            {errors.authorName}
                                        </span>
                                    )}
                                </div>
                                <Button
                                    buttonText="CREATE AUTHOR"
                                    onClick={handleCreateAuthor}
                                    className="primary-button"
                                />
                            </div>
                        </div>
                        <div>
                            <h3 className="create-course-subtitle">
                                Course Authors
                            </h3>
                            <ul>
                                {courseAuthors.map((author) => (
                                    <AuthorItem
                                        key={author.id}
                                        id={author.id}
                                        name={author.name}
                                        onDelete={handleRemoveAuthorFromCourse}
                                    />
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div>
                        <h3>Authors List</h3>
                        <ul>
                            {allAuthors.map((author) => (
                                <AuthorItem
                                    key={author.id}
                                    id={author.id}
                                    name={author.name}
                                    onAdd={handleAddAuthorToCourse}
                                    onDelete={handleDeleteAuthor}
                                />
                            ))}
                        </ul>
                    </div>
                </div>

                <Button buttonText="CANCEL" />
                <Button buttonText="CREATE COURSE" />
            </form>
        </>
    );
}

export default CreateCourse;
