import './Listtask.css'
export default function Listtask({task , onDelete}) {

  return (

    <div className="task-item">
      <li>{task.text}</li>
      <button className="delete-btn" onClick={() => onDelete(task.id)} >-</button>
    </div>
  )
}