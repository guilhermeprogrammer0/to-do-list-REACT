import './App.css';
import React, { useState } from "react";
import TodoItem from './components/TodoItem';
function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() && !tasks.some((existeTask) => existeTask.text === task.trim())) {
      setTasks([...tasks, { id: Math.floor(Math.random() * 1000), text: task }]);
      setTask("");
    }
    else {
      alert("Por favor, insira uma tarefa válida!");
    }
  }
  const deleteTask = (id) => {
    if (window.confirm("Deseja mesmo excluir?")) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  }
  return (
    <div className="App">
      <h1 className="bg-blue-600 p-5 text-5xl text-white">Minha Todo List</h1>
      <div className="flex gap-3 justify-center items-center">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder='Adicione uma nova tarefa' className="p-3 bg-zinc-100 rounded w-[300px] mb-3 mt-3" />
        <button onClick={addTask} className="p-4 bg-blue-800 text-white rounded-md w-1/6 text-lg">Adicionar</button>
      </div>
      <ul className="bg-zinc-200 w-1/2 m-auto p-3 text-xl">
        {
          tasks.length === 0 ? (
            <p className="text-red-600"> Sem tarefas </p>
          ) : (
            tasks.map((task) => (
              <TodoItem key={task.id} task={task} onDelete={deleteTask} />
            ))
          )
        }
      </ul>
    </div>
  );
}

export default App;
