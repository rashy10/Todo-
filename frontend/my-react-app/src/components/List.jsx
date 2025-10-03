import './List.css'
import { useState } from 'react'
import Listtask from './Listtask.jsx'

export default function List({ list ,listIndex, onAddTask, onDeleteTaskitem,onDeleteList}) {
    const [newTask, setNewTask] = useState('')  
    const [newDate, setNewDate] = useState('')
   
    const handleClick = () => {
        if (newTask.trim() === '') return
  
        const task = {
            id: Date.now(),
            text: newTask,
            date: newDate,
            completed: false
        }
        console.log(listIndex);

        onAddTask(listIndex, task)
        setNewTask('')
        setNewDate('')
    }
    const onDeleteTask = (taskId) => {
        // Call the onDeleteTask function passed from App component
        onDeleteTaskitem(listIndex, taskId);
       
      }
    
    return (<>
    <div className="list-container"> 
        <h2>{list.name}</h2>
        <div className='task-inputs'>
            <input type="text" placeholder="Add a new task" value={newTask} onChange={(e) => setNewTask(e.target.value)} />
            <input type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)}      />
            <button className="add-task-btn" onClick={handleClick}>add</button>
        </div>
        <div>
        {list.tasks.length === 0 ? ( <div className="no-tasks">No tasks added yet</div>) : (

            list.tasks.map((task) => {
                return (
                    <Listtask task={task} key={task.id} onDelete={onDeleteTask} />
                )
            })

           
        )}
        </div>
        <button onClick={() => onDeleteList(listIndex)}>X</button>

    </div>


    </>)
}
  
 