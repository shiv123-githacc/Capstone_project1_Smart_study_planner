
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import apiRequest from "../services/api";

function EditSession() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        subject: "",
        topic: "",
        studyDate: "",
        duration: "",
        reminderTime: "",
        status: "Pending"
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSession = async () => {
            try {
                const data = await apiRequest(`/study/${id}`);
                const session = data.session;

                setFormData({
                    subject: session.subject,
                    topic: session.topic,
                    studyDate: new Date(session.studyDate)
                        .toISOString().split("T")[0],
                    duration: session.duration,
                    reminderTime: session.reminderTime,
                    status: session.status
                });

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchSession();
    }, [id]);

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
            await apiRequest(`/study/${id}`, {
                method: "PUT",
                body: JSON.stringify({
                    ...formData,
                    duration: Number(formData.duration)
                })
            });

            alert("Study session updated successfully!");
            navigate("/dashboard");

        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) return <p>Loading session...</p>;

    return (
        <div>
            <h1>Edit Study Session</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Subject:</label>
                    <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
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
                        min="1"
                        value={formData.duration}
                        onChange={handleChange}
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

                <div>
                    <label>Status:</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>

                <button type="submit">Update Session</button>
            </form>

            {error && <p>{error}</p>}
        </div>
    );
}

export default EditSession;
