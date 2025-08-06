import { useState } from "react"
import Navbar from "./components/Navbar"
import Table from "./components/Table"
import Form from "./components/Form"
import { dataTodos } from "./utils/dataTodo"

const App = () => {
  const [todos, setTodos] = useState(dataTodos);
  const [selectedTodo, setSelectedTodo] = useState(null);


  const [popFormTodo, setPopFormtodo] = useState(false);

  const handleAddTodo = (newTodo) => {
    setTodos([
      ...todos,
      { ...newTodo, id: todos.length + 1 }
    ]);
  }

  const handleEditTodo = (todoId) => {
    const found = todos.find((item) => item.id === todoId);
    setSelectedTodo(found);
    setPopFormtodo(true);
  };

  const handleUpdateTodo = (id, updatedTask) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, task: updatedTask } : todo
    );
    setTodos(updatedTodos);
    setSelectedTodo(null); // reset selected
    setPopFormtodo(false); // tutup form
  };



  const handleDoneTodo = (todoId) => {
    const updateTodos = todos.map((item) => {
      return item.id === todoId ?
        {
          ...item,
          isCompleted: !item.isCompleted
        }
        :
        item
    })
    setTodos(updateTodos)
  }

  const handleDeleteTodo = (todoId) => {
    const deleteTodo = todos.filter((item) => {
      return item.id !== todoId
    })
    setTodos(deleteTodo)
  }

  const handlePopFormtodo = (showStatus) => {
    setPopFormtodo(showStatus)
  }

  return (
    <div>
      <Navbar />
      <div className="px-4">
        <Table data={todos} showForm={handlePopFormtodo} showStatus={popFormTodo} doneHandle={handleDoneTodo} deleteHandle={handleDeleteTodo} editHandle={handleEditTodo} />
        {popFormTodo && (
          <Form data={selectedTodo} onAdd={handleAddTodo} onEdit={handleUpdateTodo} />
        )}

      </div>
    </div>
  )

}
export default App