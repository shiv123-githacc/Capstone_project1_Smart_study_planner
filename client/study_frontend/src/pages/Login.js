
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import apiRequest from "../services/api";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const data = await apiRequest("/auth/login", {
                method: "POST",
                body: JSON.stringify(formData)
            });

            // Store login token
            localStorage.setItem("token", data.token);

            // Store user details
            localStorage.setItem("user", JSON.stringify(data.user));

            // Navigate to dashboard
            navigate("/dashboard");

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h2>Student Login</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                    />
                </div>

                <div>
                    <label>Password:</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        required
                    />
                </div>

                <button type="submit">Login</button>
            </form>

            {error && <p>{error}</p>}

            <p>
                Don't have an account?{" "}
                <Link to="/register">Register here</Link>
            </p>
        </div>
    );
}

export default Login;
