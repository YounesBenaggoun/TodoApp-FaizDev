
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
      <div id="Page" className="m-auto md:w-2/3 bg-base-300 p-5 rounded-2xl gap-3 flex flex-col">

        <div id="Formulaire" className="flex gap-3 md:flex-row flex-col">
          <input
            className="input  w-full" type="text"
            placeholder="Ajouter Une Tache"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          ></input>
          <select className="select  w-full" value={priority}>
            <option>Urgent</option>
            <option>Moyenne</option>
            <option>Basse</option>
          </select>
          <button
            className="btn btn-primary"
            onClick={addTodo}
          >Ajouter</button>
        </div>

        <div id="Filter" className="flex  justify-between">
          <div className="flex gap-x-3 flex-col md:flex-row ">
            <button className="btn btn-soft">Tous (5)</button>
            <button className="btn btn-primary">Urgente (5)</button>
            <button className="btn btn-soft">Moyenne (5)</button>
            <button className="btn btn-soft">Basse (5)</button>
          </div>
          <button className="btn btn-warning">Finir La Selection</button>
        </div>

        <ul id="TodoList" className="divide-y divide-primary/20 " >
          <li className="flex justify-between items-center p-3">
            <label className="flex gap-x-2  items-center">

              <input type="checkbox" className="checkbox checkbox-primary checkbox-sm" ></input>
              <span className="font-bold">Voir L'Assurance SAA</span>
              <span className="badge badge-accent text-xs">Urgente</span>
            </label>
            <button className="btn btn-soft btn-error btn-sm"><Trash className="w-4 h-4" /></button>
          </li>

          <li className="flex justify-between items-center p-3">
            <label className="flex gap-x-2  items-center">

              <input type="checkbox" className="checkbox checkbox-primary checkbox-sm" ></input>
              <span className="font-bold">Voir L'Assurance SAA Puis Revoir le technicien et Mécanicien</span>
              <span className="badge badge-accent text-xs">Urgente</span>
            </label>
            <button className="btn btn-soft btn-error btn-sm"><Trash className="w-4 h-4" /></button>
          </li>
        </ul>

      </div>
    </>
  )
}

export default App
