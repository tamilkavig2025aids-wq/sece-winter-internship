
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const TaskForm = ({
    formData,
    setFormData,
    onSubmit,
    editing,
    loading
}) => {

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <form onSubmit={onSubmit} className="space-y-4">

            <div>
                <label className="text-sm font-medium">
                    Task Title
                </label>

                <Input
                    type="text"
                    name="title"
                    placeholder="Enter task title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    disabled={loading}
                />
            </div>

            <div>
                <label className="text-sm font-medium">
                    Description
                </label>

                <Textarea
                    name="description"
                    placeholder="Enter description"
                    value={formData.description}
                    onChange={handleChange}
                    disabled={loading}
                />
            </div>

            <div>
                <label className="text-sm font-medium">
                    Priority
                </label>

                <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    disabled={loading}
                    className="w-full rounded-md border p-2 bg-background"
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </div>

            <div>
                <label className="text-sm font-medium">
                    Status
                </label>

                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    disabled={loading}
                    className="w-full rounded-md border p-2 bg-background"
                >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>
            </div>

            <Button
                type="submit"
                className="w-full"
                disabled={loading}
            >
                {loading
                    ? "Please wait..."
                    : editing
                        ? "Update Task"
                        : "Add Task"
                }
            </Button>

        </form>
    );
};

export default TaskForm;
