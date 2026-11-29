
import { useEffect, useState } from "react";
import { Trash } from "lucide-react"

type Priority_type = "Urgent" | "Moyenne" | "Basse";
type Todo_type = {
  id: number;
  text: string;
  priority: Priority_type;
}

function App() {
  const [priority, setPriority] = useState<Priority_type>("Moyenne");
  const [input, setInput] = useState<string>("");

  const savedTodos = localStorage.getItem("todos");
  const initialTodos = savedTodos ? JSON.parse(savedTodos) : [];
  const [todos, setTodos] = useState<Todo_type[]>(initialTodos);


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));

  }, [todos]);

  function addTodo() {
    if (input.trim() == "") {
      return false;
    }
    const newTodo: Todo_type = {
      id: Date.now(),
      text: input.trim(),
      priority: priority
    }

    const newTodos = [newTodo, ...todos];
    setTodos(newTodos);
    console.log(todos);




  }
  console.log(input, priority);
  console.log(todos);
  let filtredTodos: Todo_type[] = [];



  return (
    <>
      <div
        id="Page"
        className="sm:m-auto w-screen p-3 md:w-2/3 bg-base-300  sm:p-5 md:rounded-2xl rounded-xl gap-3 flex flex-col"
      >
        {/* Formulaire */}
        <div id="Formulaire" className="flex gap-3 md:flex-row flex-col">
          <input
            className="input w-full"
            type="text"
            placeholder="Ajouter Une Tache"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <select
            className="select w-full "
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Urgent</option>
            <option>Moyenne</option>
            <option>Basse</option>
          </select>
          <button className="btn btn-primary w-full md:w-auto" onClick={addTodo}>
            Ajouter
          </button>
        </div>

        {/* Filtres */}
        <div
          id="Filter"
          className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center"
        >
          <div className="grid grid-cols-2 gap-2 md:flex md:gap-x-3">
            <button className="btn btn-soft btn-sm md:btn-md">Tous (5)</button>
            <button className="btn btn-primary btn-sm md:btn-md">Urgente (5)</button>
            <button className="btn btn-soft btn-sm md:btn-md">Moyenne (5)</button>
            <button className="btn btn-soft btn-sm md:btn-md">Basse (5)</button>
          </div>
          <button className="btn btn-warning btn-sm md:btn-md w-full md:w-auto">
            Finir La Selection
          </button>
        </div>

        {/* Liste */}
        <ul id="TodoList" className="divide-y divide-primary/20">
          <li className="flex justify-between items-start gap-2 p-2 sm:p-3">
            <label className="flex gap-x-2 items-start min-w-0 flex-1">
              <input
                type="checkbox"
                className="checkbox checkbox-primary checkbox-sm mt-1 shrink-0"
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-x-2 min-w-0">
                <span className="font-bold break-words">Voir L'Assurance SAA</span>
                <span className="badge badge-accent text-xs w-fit">Urgente</span>
              </div>
            </label>
            
            <button className="btn btn-soft btn-error btn-sm shrink-0">
              <Trash className="w-4 h-4" />
            </button>
          </li>

          <li className="flex justify-between items-start gap-2 p-2 sm:p-3">
            <label className="flex gap-x-2 items-start min-w-0 flex-1">
              <input
                type="checkbox"
                className="checkbox checkbox-primary checkbox-sm mt-1 shrink-0"
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-x-2 min-w-0">
                <span className="font-bold break-words">
                  Voir L'Assurance SAA Puis Revoir le technicien et Mécanicien
                </span>
                <span className="badge badge-accent text-xs w-fit">Urgente</span>
              </div>
            </label>
            <button className="btn btn-soft btn-error btn-sm shrink-0">
              <Trash className="w-4 h-4" />
            </button>
          </li>
        </ul>
      </div>
    </>
  )
}

export default App
