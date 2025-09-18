import './Newlist.css'
import { useState } from 'react'

export default function NewList({ setList }) {
  const [newListName, setNewListName] = useState('')

  const handleCreateList = () => {
    if (newListName.trim() === '') return

    setList(prev => 
      [...prev,  { name: newListName.trim() , tasks: [] }]
    )
    setNewListName('')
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