import { REGISTER_TEXT } from "../../constants";

import Input from "../../common/Input/Input";
import Button from "../../common/Button/Button";
import Login from "../Login/Login";

import { useState } from "react";

import "./registration.css";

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

    const [showLogin, setShowLogin] = useState(false);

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

    const handleSubmit = (event: React.FormEvent) => {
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

        setFormData({ name: "", email: "", password: "" });
        console.log("Registered with data:", formData);
    };

    if (showLogin) {
        return <Login onBackToRegistration={() => setShowLogin(false)} />;
    }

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
                    If you have an account you may
                    <span
                        className="login-link"
                        onClick={() => setShowLogin(true)}
                    >
                        Login
                    </span>
                </p>
            </form>
        </div>
    );
}

export default Registration;
