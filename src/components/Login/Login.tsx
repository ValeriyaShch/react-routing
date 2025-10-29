import { useState } from "react";

import Input from "../../common/Input/Input";
import Button from "../../common/Button/Button";

import { LOGIN_TEXT } from "../../constants";

import "./login.css";

interface LoginProps {
    onBackToRegistration?: () => void;
}

function Login({ onBackToRegistration }: LoginProps) {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [errors, setErrors] = useState({
        email: "",
        password: "",
    });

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

        setFormData({ email: "", password: "" });
        console.log("Registered with data:", formData);
    };

    return (
        <div className="login-container">
            <h1 className="login-title">Login</h1>
            <form onSubmit={handleSubmit} className="login-form">
                <div className="login-field-container">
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
                <div className="login-field-container">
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
                    buttonText={LOGIN_TEXT}
                    className="primary-button"
                    type="submit"
                />
                <div>
                    <p className="toggle-form-text">
                        If you don't have an account you may{" "}
                        <span
                            onClick={onBackToRegistration}
                            className="registration-link"
                        >
                            Registration
                        </span>
                    </p>
                </div>
            </form>
        </div>
    );
}

export default Login;
