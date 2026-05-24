"use client";

import "./style.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { set } from "mongoose";

export default function Home() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [editId, setEditId] = useState<null | string>(null);
    const [editText, setEditText] = useState("");

    const fetchTasks = async () => {

        const res = await axios.get("/api/taskList");
        setTasks(res.data);

    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const extracttasks = (event: any) => {
        const currentTasks = event.target.value;
        setTask(currentTasks);
    }

    const addtask = async () => {
        if (task.trim() === "") {
            alert("Task is empty");
            return;
        }
        
        
        setLoading(true);
        
        await axios.post("/api/taskList", {
            text: task
        });
        setTask("");
        await fetchTasks()
        setLoading(false);
    }
    const deleteTask = async (id: string) => {
        await axios.delete("/api/taskList", {
            data: { id },
        });
        fetchTasks();
    };
    const updateTask = async () => {
        if (!editText.trim() || !editId) return;

        await axios.patch("/api/taskList", {
            id: editId,
            text: editText,
        });
        setTask("");

        fetchTasks();

        setEditId(null);
        setEditText("");

        setLoading(false);

    };


    return (
        <div className="todo-page">
            <h1>Todo List</h1>

            <div className="todo-input">
                <input
                    type="text"
                    placeholder="Enter a task..."
                    value={task}
                    onChange={extracttasks}
                />

                <button onClick={addtask}>
                    {loading ? "Adding..." : "Add"}
                </button>
            </div>


            <div className="task-container">
                {tasks.map((task: { _id: string, text: string }) => (
                    <div key={task._id} className="task-card">

                        {editId === task._id ? (<>


                            <div className="flex gap-2 button-container task-placeholder">
                                <button
                                    onClick={updateTask}
                                    className="bg-green-500 text-white px-2 rounded cursor-pointer"
                                >
                                    ✔
                                </button>
                                <input
                                    value={editText}
                                    onChange={(e) => setEditText(e.target.value)}
                                    className=" rounded mr-2 flex-1 "
                                />
                                <button
                                    onClick={() => {
                                        setEditId(null);
                                        setEditText("");
                                    }}
                                    className="bg-gray-400 text-white px-2 rounded cursor-pointer"
                                >
                                    ✖
                                </button>
                            </div>
                        </>) : (
                            <>
                                <div className="button-container">

                                    <span >{task.text}</span>
                                    <div className="flex gap-3 button-container">
                                        <button
                                            onClick={() => {
                                                setEditId(task._id);
                                                setEditText(task.text);
                                            }}
                                            className="cursor-pointer"
                                        >

                                            ✏️
                                        </button>
                                        <button
                                            onClick={() => deleteTask(task._id)}
                                            className="cursor-pointer"
                                        >
                                            ❌
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}