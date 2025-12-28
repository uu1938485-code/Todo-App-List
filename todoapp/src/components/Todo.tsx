"use client";

import { useEffect, useState } from "react";

interface Todo {
    id: number;
    title: string;
    category: string;
    priority: "High" | "Medium" | "Low";
    status: "todo" | "inprogress" | "completed";
}

const Todo = () => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [todoName, setTodoName] = useState("");
    const [category, setCategory] = useState("General");
    const [priority, setPriority] = useState<"High" | "Medium" | "Low">("Medium");

   
    useEffect(() => {
        const storedTodos = localStorage.getItem("todos");
        if (storedTodos) {
            setTodos(JSON.parse(storedTodos));
        }
    }, []);

    
    const saveTodos = (updatedTodos: Todo[]) => {
        setTodos(updatedTodos);
        localStorage.setItem("todos", JSON.stringify(updatedTodos));
    };

   
    const addTodos = () => {
        if (!todoName.trim()) return;

        const newTodo: Todo = {
            id: Date.now(),
            title: todoName,
            category,
            priority,
            status: "todo", 
        };

        saveTodos([...todos, newTodo]);
        setTodoName("");
    };

    
    const deleteTodo = (id: number) => {
        saveTodos(todos.filter((todo) => todo.id !== id));
    };

    const changeStatus = (id: number, status: Todo["status"]) => {
        const updatedTodos = todos.map((todo) =>
            todo.id === id ? { ...todo, status } : todo
        );
        saveTodos(updatedTodos);
    };

    return (
        <div className="h-full flex flex-col justify-center items-center mt-4">

           
            <div className="p-4 flex flex-col space-y-2 text-black w-1/2">

                <textarea
                    value={todoName}
                    onChange={(e) => setTodoName(e.target.value)}
                    className="p-2 border rounded"
                    placeholder="Enter todo..."
                />

                
                <select
                    className="p-2 border rounded"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option>General</option>
                    <option>Study</option>
                    <option>Work</option>
                    <option>Personal</option>
                    <option>Shopping</option>
                </select>

                
                <select
                    className="p-2 border rounded"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                </select>

                <button
                    className="p-4 bg-violet-700 rounded hover:bg-violet-900 text-white font-bold"
                    onClick={addTodos}
                >
                    Add Todo
                </button>
            </div>

            
            <div className="flex flex-col mt-4 w-1/2 space-y-3">
                {todos.map((todo) => (
                    <div
                        key={todo.id}
                        className="flex justify-between items-center p-3 border rounded bg-gray-100"
                    >
                        <div className="w-1/3">
                            <p className="font-bold">{todo.title}</p>
                            <p className="text-sm text-gray-600">
                                Category: {todo.category}
                            </p>
                            <p className="text-sm">
                                Priority:{" "}
                                <span className={
                                    todo.priority === "High"
                                        ? "text-red-600"
                                        : todo.priority === "Medium"
                                        ? "text-yellow-600"
                                        : "text-green-600"
                                }>
                                    {todo.priority}
                                </span>
                            </p>
                        </div>

                        
                        <select
                            value={todo.status}
                            onChange={(e) =>
                                changeStatus(todo.id, e.target.value as Todo["status"])
                            }
                            className="p-2 border rounded"
                        >
                            <option value="todo">Todo</option>
                            <option value="inprogress"> In Progress</option>
                            <option value="completed"> Completed</option>
                        </select>

                        {/* Delete */}
                        <button
                            className="bg-red-600 text-white font-bold px-4 py-2 rounded-lg hover:bg-red-700 hover:scale-105 transition-all duration-200 shadow-md"
                            onClick={() => deleteTodo(todo.id)}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Todo;
