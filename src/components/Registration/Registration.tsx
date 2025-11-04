import { REGISTER_TEXT } from "../../constants";

import Input from "../../common/Input/Input";
import Button from "../../common/Button/Button";

import { useState } from "react";

import "./registration.css";
import { Link, useNavigate } from "react-router-dom";

function Registration() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [errors, setErrors] = useState({
        name: "",
        email: "",
        password: "",
    });

    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        if (errors[name as keyof typeof errors]) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                [name]: "",
            }));
        }
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        const newErrors = {
            name: formData.name.trim() === "" ? "Name is required" : "",
            email: formData.email.trim() === "" ? "Email is required" : "",
            password:
                formData.password.trim() === "" ? "Password is required" : "",
        };

        setErrors(newErrors);

        const hasErrors = Object.values(newErrors).some(
            (error) => error !== ""
        );

        if (hasErrors) {
            return;
        }

        console.log("Registered with data:", formData);
        try {
            const response = await fetch("http://localhost:4000/register", {
                method: "POST",
                body: JSON.stringify(formData),
                headers: {
                    "Content-Type": "application/json",
                },
            });
            const result = await response.json();

            if (response.ok) {
                setFormData({ name: "", email: "", password: "" });
                setErrors({ name: "", email: "", password: "" });
                navigate("/login");
            } else {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    email: result.message || "Registration failed.",
                }));
            }
        } catch (error) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                email: "Network error. Please try again.",
            }));
        }
    };

    return (
        <div className="form-container">
            <h1 className="registration-title">Registration</h1>
            <form onSubmit={handleSubmit} className="registration-form">
                <div className="input-field-container">
                    <Input
                        labelText="Name"
                        id="username"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        name="name"
                        className={errors.name ? "input-error" : ""}
                    />
                    {errors.name && (
                        <span className="error-message">{errors.name}</span>
                    )}
                </div>
                <div className="input-field-container">
                    <Input
                        labelText="Email"
                        id="email"
                        type="text"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? "input-error" : ""}
                    />
                    {errors.email && (
                        <span className="error-message">{errors.email}</span>
                    )}
                </div>
                <div className="input-field-container">
                    <Input
                        labelText="Password"
                        id="password"
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className={errors.password ? "input-error" : ""}
                    />
                    {errors.password && (
                        <span className="error-message">{errors.password}</span>
                    )}
                </div>

                <Button
                    buttonText={REGISTER_TEXT}
                    className="primary-button"
                    type="submit"
                />
                <p className="toggle-form-text">
                    If you have an account you may{" "}
                    <Link to="/login" className="login-link">
                        Login
                    </Link>
                </p>
            </form>
        </div>
    );
}

export default Registration;
