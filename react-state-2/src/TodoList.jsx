import { useState } from "react"

export default function TodoList() {
    let [todo, setTodo] = useState([]);
    let [newTast, setNewTask] = useState("");

    function addNewTask() {
        console.log("new task addded");
        setTodo([...todo, newTast]);
        setNewTask("");
    }

    function updateTodo() {
        console.log(event.target.value);
        setNewTask(event.target.value);
    }

    return (
        <div>
            <h2>Todo List</h2>
            <input type="text" placeholder="Enter Task" value={newTast} onChange={updateTodo}></input>
            <button onClick={addNewTask}>Add Task</button><br />
            <ul> List to Do
                <p>{todo.map((todo) => <li>{todo}</li>)}</p>
            </ul>
        </div>
    )
}