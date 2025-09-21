import { useState , useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NewList from './components/Newlist.jsx'
import List from './components/List.jsx'

function App() {
  
  const [todoList, setTodolist] = useState([])
  const load = async () => {
    try{
      const response = await fetch("http://localhost:3000/api/lists");
      if (!response.ok) {
        throw new Error('Failed to fetch lists');
      }
      const lists = await response.json();
      setTodolist(lists);
    }catch (err) {
      console.error("Error:", err);
    }
  }
  useEffect(() => {
    load();
  }, []); // <-- empty array = run only on mount

  

  const addTaskToList = async (listIndex, newTask) => {
  

    try{
      const response = await fetch(`http://localhost:3000/api/lists/${listIndex+1}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask)
      });
      if (!response.ok) {
        throw new Error('Failed to add task');
      }
      const createdTask = await response.json();
      console.log('Task added:', createdTask);
    }catch (err) {
      console.error("Error:", err);
    }
    load();
  }

  const deleteTaskFromList = async (listIndex, taskId) => {
    // setTodolist(prev =>(
    //   prev.map((list,index)=>
    //     index === listIndex ? { ...list, tasks: list.tasks.filter((task) => task.id !== taskId) } : list
    // )))

    const response = await fetch(`http://localhost:3000/api/lists/${listIndex+1}/tasks/${taskId}`, 
      { method: 'DELETE', headers: { 'Content-Type': 'application/json' } })

    if (!response.ok) {
      throw new Error('Failed to delete task');
    }
    console.log('Task deleted:');
    load();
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
