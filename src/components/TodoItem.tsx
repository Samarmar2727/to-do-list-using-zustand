import { useState } from "react";
import { useTodoStore } from "../stores/TodosStore";
import {useShallow} from "zustand/shallow";

type Props = {
  id: number;
  text: string;
  isCompleted: boolean;
};

export default function TodoItem({ id, text, isCompleted }: Props) {
  const { deleteTask, completedTask, updateTask } = useTodoStore(
  useShallow((state) => ({
    deleteTask: state.deleteTask,
    completedTask: state.completedTask,
    updateTask: state.updateTask,
  }))
);

  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(text);

  const handleUpdate = () => {
    if (newText.trim()) {
      updateTask(id, newText);
      setIsEditing(false);
    }
  };

  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "10px",
        borderBottom: "1px solid #ddd",
      }}
    >
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={isCompleted}
        onChange={() => completedTask(id)}
        style={{
          width: "18px",
          height: "18px",
          cursor: "pointer",
          accentColor: "navy", 
        }}
      />

      {isEditing ? (
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          style={{
            flex: 1,
            padding: "6px 8px",
            border: "1px solid #ccc",
            borderRadius: "6px",
          }}
        />
      ) : (
        <span
          style={{
            textDecoration: isCompleted ? "line-through" : "none",
            flex: 1,
            color: isCompleted ? "#999" : "#333",
            fontSize: "16px",
          }}
        >
          {text}
        </span>
      )}

      {/*Buttons*/}
      {isEditing ? (
        <button
          onClick={handleUpdate}
          style={{
            backgroundColor: "navy",
            color: "white",
            padding: "6px 12px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Save
        </button>
      ) : (
        <button
          onClick={() => setIsEditing(true)}
          style={{
            backgroundColor: "brown", 
            color: "white",
            padding: "6px 12px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Edit
        </button>
      )}

      <button
        onClick={() => deleteTask(id)}
        style={{
          backgroundColor: "crimson",
          color: "white",
          padding: "6px 12px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Delete
      </button>
    </li>
  );
}
