import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import "./TodoList.css";

export default function TodoList() {
    let [todos, setTodo] = useState([{task:"sample task", id: uuidv4(), done: false}]);
    let [newTask, setNewTask] = useState("");

    function addNewTask() {
        if (!newTask.trim()) return;
        console.log("new task addded");
        setTodo([...todos, {task: newTask, id: uuidv4(), done: false}]);
        setNewTask("");
    }

    function updateTodo(e) {
        console.log(e.target.value);
        setNewTask(e.target.value);
    }

    function deleteTodo(id) {
        setTodo((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
    }

    function upperCaseAll() {
        const upperCaseAll = todos.map((todo) => ({
                ...todo,
                task: todo.task.toUpperCase()
        }))
        setTodo(upperCaseAll);
    }

    function uppercaseOne(id) {
        const upperCaseAll = todos.map((todo) => (todo.id === id ?{
                ...todo,
                task: todo.task.toUpperCase()
        }: todo))
        setTodo(upperCaseAll);
    }

    function markAsDone(id) {
        setTodo((prevTodos) => prevTodos.map((todo) => (todo.id === id? {...todo, done: !todo.done}: todo)));
    }

    return (
        <div className="todo-container">
            <h2 className="title">Todo List</h2>
            <input className="task-input" type="text" placeholder="Enter Task" value={newTask} onChange={updateTodo}></input>
            <button className="add-btn" onClick={addNewTask}>Add Task</button><br />
            <h2 className="subtitle">Task to do</h2>
            <ul className="todo-list">{todos.map((todo) =>
                <li className="todo-item" key= {todo.id}>
                    <span className={todo.done ? "task done" : "task"} style={todo.done? {textDecorationLine: "line-through"}:{}}>
                    <input className="checkbox" type="checkbox" checked={todo.done} onChange={() => markAsDone(todo.id)}/>
                    {todo.task} &nbsp;
                    <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>Delete</button>
                    <button className="upper-btn" onClick={() => uppercaseOne(todo.id)}>Uppercase One</button>
                    </span>
                </li>
                )}
                
            <button className="upper-all-btn" onClick={upperCaseAll}>Upper case All</button>
            </ul>
        </div>
    )
}