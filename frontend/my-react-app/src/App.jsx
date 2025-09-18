import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NewList from './components/Newlist.jsx'
import List from './components/List.jsx'

function App() {
  
  const [todoList, setTodolist] = useState([])
  console.log(todoList)
  
  const addTaskToList = (listIndex, newTask) => {
    setTodolist(prev => 
      prev.map((list, index) => 
        index === listIndex ? { ...list, tasks: [...list.tasks, newTask] } : list
      )
    )
  }

  const deleteTaskFromList = (listIndex, taskId) => {
    setTodolist(prev =>(
      prev.map((list,index)=>
        index === listIndex ? { ...list, tasks: list.tasks.filter((task) => task.id !== taskId) } : list
    )))
  }
  return (
    <div>
      <NewList setList={setTodolist} />
      <main className="lists-section">
      {todoList.length === 0 ? ( <div className="no-lists">No lists created yet</div>) : (
            <div className="todolist-grid">
              {todoList.map((element,id) => (
                <List key={id} list={element} listIndex={id} onAddTask={addTaskToList}  onDeleteTaskitem={deleteTaskFromList} />
              ))}
            </div>
          )}
      </main>
    </div>
  )
}




export default App
