
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import apiRequest from "../services/api";

function Dashboard() {
    const [sessions, setSessions] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    // Fetch study sessions from the backend
    const fetchSessions = async () => {
        try {
            setError("");

            const data = await apiRequest("/study");

            // Backend returns a direct array of sessions
            setSessions(
                Array.isArray(data) ? data : data.sessions || []
            );

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };


const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this study session?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        await apiRequest(`/study/${id}`, {
            method: "DELETE"
        });

        // Refresh sessions after deletion
        fetchSessions();

    } catch (err) {
        setError(err.message);
    }
};


    useEffect(() => {
        fetchSessions();
    }, []);

    // Get today's date in YYYY-MM-DD format
    const today = new Date().toLocaleDateString("en-CA");


const now = new Date();

const dueNowSessions = sessions.filter((session) => {
    const sessionDate = new Date(session.studyDate);
    const [hours, minutes] = session.reminderTime.split(":").map(Number);

    sessionDate.setHours(hours, minutes, 0, 0);

    return (
        session.status === "Pending" &&
        sessionDate.toDateString() === now.toDateString() &&
        sessionDate <= now
    );
});

const overdueSessions = sessions.filter((session) => {
    const sessionDate = new Date(session.studyDate);
    const [hours, minutes] = session.reminderTime.split(":").map(Number);

    sessionDate.setHours(hours, minutes, 0, 0);

    return (
        session.status === "Pending" &&
        sessionDate < now &&
        sessionDate.toDateString() !== now.toDateString()
    );
});


    

    // Filter today's sessions
    const todaySessions = sessions.filter((session) => {
        const sessionDate = new Date(session.studyDate)
            .toLocaleDateString("en-CA");

        return sessionDate === today;
    });

    // Calculate completed and pending sessions
    const completedSessions = sessions.filter(
        (session) => session.status === "Completed"
    );

    const pendingSessions = sessions.filter(
        (session) => session.status === "Pending"
    );

    // Calculate completed study minutes
    const completedMinutes = completedSessions.reduce(
        (total, session) => total + Number(session.duration),
        0
    );


const todayCompletedSessions = todaySessions.filter(
    (session) => session.status === "Completed"
);

const todayProgress = todaySessions.length === 0
    ? 0
    : Math.round(
        (todayCompletedSessions.length / todaySessions.length) * 100
    );


    if (loading) {
        return <h2>Loading dashboard...</h2>;
    }

    return (
        <div>
            <h1>Smart Study Planner Dashboard</h1>

            <Link to="/add-session">
                <button>Add Study Session</button>
            </Link>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <h2>Study Summary</h2>


<h2>Study Reminders</h2>

<h3>Due Now</h3>
{dueNowSessions.length === 0 ? (
    <p>No sessions due now.</p>
) : (
    dueNowSessions.map((session) => (
        <p key={session._id}>
            {session.subject} - {session.topic}
        </p>
    ))
)}

<h3>Overdue</h3>
{overdueSessions.length === 0 ? (
    <p>No overdue sessions.</p>
) : (
    overdueSessions.map((session) => (
        <p key={session._id}>
            {session.subject} - {session.topic}
        </p>
    ))
)}


            <p>Total Sessions: {sessions.length}</p>

            <p>
                Completed Sessions: {completedSessions.length}
            </p>

            <p>
                Pending Sessions: {pendingSessions.length}
            </p>

            <p>
                Completed Study Time: {completedMinutes} minutes
            </p>

            <h2>Today's Study Sessions</h2>


<h2>Today's Study Progress</h2>

<p>
    Completed: {todayCompletedSessions.length} / {todaySessions.length}
</p>

<p>
    Progress: {todayProgress}%
</p>


            {todaySessions.length === 0 ? (
                <p>No study sessions planned for today.</p>
            ) : (
                todaySessions.map((session) => (
                    <div key={session._id}>
                        <h3>{session.subject}</h3>

                        <p>Topic: {session.topic}</p>

                        <p>
                            Duration: {session.duration} minutes
                        </p>

                        <p>
                            Reminder: {session.reminderTime}
                        </p>

                        <p>Status: {session.status}</p>

                        <Link to={`/edit-session/${session._id}`}>
    Edit
</Link>

<button
    onClick={() => handleDelete(session._id)}
>
    Delete
</button>
                    </div>
                ))
            )}
        </div>
    );
}

export default Dashboard;
