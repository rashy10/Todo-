import './Newlist.css'
import { useState } from 'react'

export default function NewList({ setList, refreshList }) {
  const [newListName, setNewListName] = useState('')

  const handleCreateList = async () => {
    if (newListName.trim() === '') return

    // setList(prev => 
    //   [...prev,  { name: newListName.trim() , tasks: [] }]
    // )
    setNewListName('')

    try{
        const response = await fetch("http://localhost:3000/api/lists", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newListName })
      });
      if (!response.ok) {
        throw new Error('Failed to add task'); 
      }
      const createdTask = await response.json();
      refreshList();
    }catch (err) {
      console.error("Error:", err);
    }
    
  }

  return (
    <div className="newlist-container">
      <div className="newlist-block">
        <h2>Create New Todo List</h2>
        <input
          type="text"
          placeholder="Enter your todo list name..."
          value={newListName}
          onChange={(e) => setNewListName(e.target.value)}
        />
        <button className="add-list-btn" onClick={handleCreateList}>+</button>
      </div>
 
    </div>
  )
}