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
   
    console.log(listIndex)
    const li = await listIndex

    try{
      const response = await fetch(`http://localhost:3000/api/lists/${listIndex}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask)
      });
      if (!response.ok) {
        throw new Error('Failed to add task');
      }
      const createdTask = await response.json();
      // console.log('Task added:', createdTask);
    }catch (err) {
      console.error("Error:", err);
    }
    load();
  }

  const deleteTaskFromList = async (listIndex, taskId) => {
    
    
    const response = await fetch(`http://localhost:3000/api/lists/${listIndex}/tasks/${taskId}`, 
      { method: 'DELETE', headers: { 'Content-Type': 'application/json' } })

    if (!response.ok) {
      throw new Error('Failed to delete task');
    }
    console.log('Task deleted:');
    load();
  }
  const deleteList = async (listId) => {
    const response = await fetch(`http://localhost:3000/api/deletelists/${listId}`, 
      { method: 'DELETE', headers: { 'Content-Type': 'application/json' } })

    if (!response.ok) {
      throw new Error('Failed to delete list');
    }
    console.log('List deleted:');
    load();
  }

  return (
    <div>
      <NewList setList={setTodolist} refreshList={load} />
      <main className="lists-section">
      {todoList.length === 0 ? ( <div className="no-lists">No lists created yet</div>) : (
            <div className="todolist-grid">
              {todoList.map((element) => (
                <List key={element.id} list={element} listIndex={element.id} onAddTask={addTaskToList}  onDeleteTaskitem={deleteTaskFromList}  onDeleteList={deleteList} />
                
              ))}
            </div>
          )}
      </main>
    </div>
  )
}




export default App
