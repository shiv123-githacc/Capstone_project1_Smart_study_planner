
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiRequest from "../services/api";

function AddSession() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        subject: "",
        topic: "",
        studyDate: "",
        duration: "",
        reminderTime: ""
    });

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setMessage("");

        if (Number(formData.duration) <= 0) {
            setError("Duration must be greater than zero.");
            return;
        }

        setLoading(true);

        try {
            const data = await apiRequest("/study", {
                method: "POST",
                body: JSON.stringify({
                    ...formData,
                    duration: Number(formData.duration)
                })
            });

            setMessage(data.message || "Study session added successfully!");

            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1>Add Study Session</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Subject:</label>
                    <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Enter subject"
                        required
                    />
                </div>

                <div>
                    <label>Topic:</label>
                    <input
                        type="text"
                        name="topic"
                        value={formData.topic}
                        onChange={handleChange}
                        placeholder="Enter topic"
                        required
                    />
                </div>

                <div>
                    <label>Study Date:</label>
                    <input
                        type="date"
                        name="studyDate"
                        value={formData.studyDate}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Duration (minutes):</label>
                    <input
                        type="number"
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        min="1"
                        placeholder="Enter duration"
                        required
                    />
                </div>

                <div>
                    <label>Reminder Time:</label>
                    <input
                        type="time"
                        name="reminderTime"
                        value={formData.reminderTime}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Adding..." : "Add Session"}
                </button>
            </form>

            {message && <p>{message}</p>}
            {error && <p>{error}</p>}
        </div>
    );
}

export default AddSession;
