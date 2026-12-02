
import { useEffect, useState } from "react";

import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";

import { Button } from "@/components/ui/button";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";

import API from "@/services/api";

const Task = () => {

    const [tasks, setTasks] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        status: "pending",
        priority: "medium",
    });

    const [editing, setEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(false);
    const [error, setError] = useState("");

    // Fetch all tasks
    const fetchTasks = async () => {
        try {
            setFetching(true);
            setError("");

            const response = await API.get("/tasks/getTask");

            setTasks(response.data.data || []);

        } catch (error) {
            console.error(
                "Error fetching tasks:",
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.msg ||
                "Unable to fetch tasks. Please login again."
            );

        } finally {
            setFetching(false);
        }
    };

    // Load tasks when page opens
    useEffect(() => {
        fetchTasks();
    }, []);

    // Reset form
    const resetForm = () => {
        setFormData({
            title: "",
            description: "",
            status: "pending",
            priority: "medium",
        });

        setEditId(null);
        setEditing(false);
        setError("");
    };

    // Create or Update Task
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            if (editing) {

                await API.put(
                    `/tasks/updateTask/${editId}`,
                    formData
                );

                alert("Task updated successfully!");

            } else {

                await API.post(
                    "/tasks/create",
                    formData
                );

                alert("Task created successfully!");
            }

            await fetchTasks();

            resetForm();

        } catch (error) {

            console.error(
                "Error saving task:",
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.msg ||
                "Unable to save task. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    // Edit Task
    const handleEdit = (task) => {

        setFormData({
            title: task.title || "",
            description: task.description || "",
            status: task.status || "pending",
            priority: task.priority || "medium",
        });

        setEditId(task._id);
        setEditing(true);
        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Delete Task
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        try {

            setError("");

            await API.delete(
                `/tasks/deleteTask/${id}`
            );

            alert("Task deleted successfully!");

            if (editing && editId === id) {
                resetForm();
            }

            await fetchTasks();

        } catch (error) {

            console.error(
                "Error deleting task:",
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.msg ||
                "Unable to delete task."
            );
        }
    };

    return (

        <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-w-4xl mx-auto space-y-6">

                {/* Page Heading */}
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Task Management
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Manage your daily tasks efficiently.
                    </p>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-100 text-red-700 p-3 rounded-md">
                        {error}
                    </div>
                )}

                {/* Task Form */}
                <Card>

                    <CardHeader>
                        <CardTitle>
                            {editing ? "Edit Task" : "Create Task"}
                        </CardTitle>
                    </CardHeader>

                    <CardContent>

                        <TaskForm
                            formData={formData}
                            setFormData={setFormData}
                            onSubmit={handleSubmit}
                            editing={editing}
                            loading={loading}
                        />

                        {editing && (

                            <Button
                                type="button"
                                variant="outline"
                                className="w-full mt-3"
                                onClick={resetForm}
                                disabled={loading}
                            >
                                Cancel Editing
                            </Button>

                        )}

                    </CardContent>

                </Card>

                {/* All Tasks */}
                <div className="space-y-4">

                    <h2 className="text-xl font-bold">
                        All Tasks ({tasks.length})
                    </h2>

                    {fetching && (
                        <p className="text-gray-500">
                            Loading tasks...
                        </p>
                    )}

                    <TaskList
                        tasks={tasks}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />

                </div>

            </div>

        </div>
    );
};

export default Task;
