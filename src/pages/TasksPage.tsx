import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { api } from "../services/api";
import TaskItem from "../components/TaskItem";
import TaskForm from "../components/TaskForm";
import Pagination from "../components/Pagination";

interface Task {
  id: number;
  title: string;
  description?: string;
  status: "pending" | "completed";
}

const TasksPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } = useQuery(
    ["tasks", search, status, page],
    async () => {
      const res = await api.get("/tasks", { params: { search, status, page } });
      return res.data.data;
    },
    { keepPreviousData: true }
  );

  const createTask = useMutation(
    (newTask: { title: string; description: string }) => api.post("/tasks", newTask),
    { onSuccess: () => queryClient.invalidateQueries("tasks") }
  );

  const deleteTask = useMutation(
    (id: number) => api.delete(`/tasks/${id}`),
    { onSuccess: () => queryClient.invalidateQueries("tasks") }
  );

  const toggleStatus = useMutation(
    (task: Task) =>
      api.put(`/tasks/${task.id}`, {
        ...task,
        status: task.status === "pending" ? "completed" : "pending",
      }),
    { onSuccess: () => queryClient.invalidateQueries("tasks") }
  );

  const handleAdd = (title: string, description: string) => {
    createTask.mutate({ title, description });
  };

  const handleDelete = (id: number) => {
    deleteTask.mutate(id);
  };

  const handleToggle = (task: Task) => {
    toggleStatus.mutate(task);
  };

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error!</div>;

return (
  <div className="container">
    <h1>قائمة المهام</h1>

    <div className="controls">
      <input
        type="text"
        placeholder="بحث..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="">الكل</option>
        <option value="pending">غير مكتملة</option>
        <option value="completed">مكتملة</option>
      </select>
    </div>

    <TaskForm onSubmit={handleAdd} />

    <ul>
      {data.data.map((task: Task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={handleDelete}
          onToggleStatus={handleToggle}
        />
      ))}
    </ul>

    <div className="pagination">
      <Pagination
        currentPage={data.current_page}
        lastPage={data.last_page}
        onPageChange={setPage}
      />
    </div>
  </div>
);

};

export default TasksPage;
