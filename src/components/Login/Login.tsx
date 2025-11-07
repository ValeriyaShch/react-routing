import { useState } from "react";

import Input from "../../common/Input/Input";
import Button from "../../common/Button/Button";

import { LOGIN_TEXT } from "../../constants";

import "./login.css";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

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

    const handleSubmit = async (event: React.FormEvent) => {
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

        try {
            const response = await fetch("http://localhost:4000/login", {
                method: "POST",
                body: JSON.stringify(formData),
                headers: {
                    "Content-Type": "application/json",
                },
            });

            const result = await response.json();
            console.log("Login successful:", result);

            if (response.ok) {
                localStorage.setItem("token", result.result);

                if (result.user && result.user.name) {
                    localStorage.setItem("user", JSON.stringify(result.user));
                }

                setFormData({ email: "", password: "" });
                setErrors({ email: "", password: "" });
                navigate("/courses");
            } else {
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    email: result.message || "Login failed.",
                }));
            }
        } catch (error) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                email: "An error occurred during login.",
            }));
        }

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
                        <Link to="/registration" className="registration-link">
                            Registration
                        </Link>
                    </p>
                </div>
            </form>
        </div>
    );
}

export default Login;
