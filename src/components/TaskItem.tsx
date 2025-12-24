import React from "react";

interface TaskProps {
  task: {
    id: number;
    title: string;
    description?: string;
    status: "pending" | "completed";
  };
  onDelete: (id: number) => void;
  onToggleStatus: (task: any) => void;
}

const TaskItem: React.FC<TaskProps> = ({ task, onDelete, onToggleStatus }) => {
 return (
  <li
    className={`task-item ${
      task.status === "completed" ? "completed" : ""
    }`}
  >
    <span onClick={() => onToggleStatus(task)}>
      {task.title}
    </span>

    <button onClick={() => onDelete(task.id)}>حذف</button>
  </li>
);

};

export default TaskItem;
