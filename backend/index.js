const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors()); // Allow frontend to connect

const PORT = process.env.PORT || 3000;

// In-memory storage for now (we'll replace with MongoDB later)
let todoLists = [
  {
    id: 1,
    name: "Sample List",
    tasks: [
      { id: 1, text: "Adithya.", date: "2024-09-17", completed: false}
    ]
  }
];

// API Routes

// Get all lists
app.get('/api/lists', (req, res) => {
  res.json(todoLists);
});

// Create new list
app.post('/api/lists', (req, res) => {
  
  const { name } = req.body;
  const newList = {
    id: todoLists.length + 1, // Simple incremental ID
    name,
    tasks: []
  };
  
  todoLists.push(newList);
  res.status(201).json(newList);
  console.log(todoLists);
});

// Add task to list
app.post('/api/lists/:listId/tasks', (req, res) => {
  
  const { listId } = req.params;
  console.log(listId);
  const { text, date } = req.body;
  
  const listIndex = todoLists.findIndex(list => list.id == listId);
  if (listIndex === -1) {
    return res.status(404).json({ error: 'List not found' });
  }

  const newTask = {
    id: Date.now(),
    text,
    date,
    completed: false
  };

  todoLists[listIndex].tasks.push(newTask);

  res.status(201).json(newTask);
});

// Delete task from list
app.delete('/api/lists/:listId/tasks/:taskId', (req, res) => {
  const { listId, taskId } = req.params;
  
  const listIndex = todoLists.findIndex(list => list.id == listId);
  if (listIndex === -1) {
    return res.status(404).json({ error: 'List not found' });
  }

  const taskIndex = todoLists[listIndex].tasks.findIndex(task => task.id == taskId);
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  todoLists[listIndex].tasks.splice(taskIndex, 1);
  res.json({ message: 'Task deleted successfully' });
});

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Todo API is running!', listsCount: todoLists.length });
});

// Start server
app.listen(3000, () => {
  console.log(`Server running on http://localhost:3000`);
});


// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });




// async function run() {
//   try {
//     // Connect the client to the server	(optional starting in v4.7)
//     await client.connect();
//     // Send a ping to confirm a successful connection
//     await client.db("admin").command({ ping: 1 });
//     console.log("Pinged your deployment. You successfully connected to MongoDB!");
//   } finally {
//     // Ensures that the client will close when you finish/error
//     await client.close();
//   }
// }
// run().catch(console.dir);








// // Test route
// app.get('/', (req, res) => {
//   res.json({ message: 'Todo API is running!', dbStatus: db ? 'Connected' : 'Disconnected' });
// });






// Create a MongoClient with a MongoClientOptions object to set the Stable API version

