import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddSession from "./pages/AddSession";
import EditSession from "./pages/EditSession";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Navigate to="/login" />} />

                <Route path="/register" element={<Register />} />

                <Route path="/login" element={<Login />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/add-session"
                    element={
                        <ProtectedRoute>
                            <AddSession />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/edit-session/:id"
                    element={
                        <ProtectedRoute>
                            <EditSession />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </>
    );
}

export default App;