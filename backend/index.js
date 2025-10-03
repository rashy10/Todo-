const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion } = require('mongodb');
const app = express();
const dotenv = require( "dotenv");
const { ObjectId } = require("mongodb");
const e = require('express');
const { v4: uuidv4 } = require('uuid');
    
    
dotenv.config();

// Middleware
app.use(express.json());
app.use(cors()); // Allow frontend to connect

const PORT = process.env.PORT 
const uri = process.env.MONGODB_URI;



// API Routes


let db; // we'll store our database reference here

async function connectDB() {
  try {
    const client = new MongoClient(process.env.MONGODB_URI);
    await client.connect();
    db = client.db(process.env.DB_NAME); // connect to the right DB
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err);
    process.exit(1);
  }
}

// Get all lists
app.get('/api/lists', async(req, res) => {
  
  try{
    const todo = await db.collection("lists").find({}).toArray();
    res.json(todo);
  }

  catch(err){console.log(err)}
});



// Create new list
app.post('/api/lists',async  (req, res) => {
  
  const { name } = req.body;
  const newList = {
    id: uuidv4(),
    name,
    tasks: []
  };
  
  await db.collection("lists").insertOne(newList);
  
  res.status(201).json(newList);
});

// Add task to list
app.post('/api/lists/:listId/tasks', async (req, res) => {
  
  const { listId } = req.params;
  const { text, date } = req.body;
  console.log(listId)

  
  const newTask = {
    id: Date.now(),
    text,
    date,
    completed: false
  };
  // const id = await new ObjectId(listId)

  try{
    const todo = await db.collection("lists").updateOne(
      { id: listId },{ $push: { tasks: newTask } }
    );
      // console.log(todo);
    
    
    if (todo.matchedCount === 0) {
      return res.status(404).json({ error: 'list not' });
    }
  } catch(err){console.log(err)}

  res.status(201).json(newTask);
});

// Delete task from list
app.delete('/api/lists/:listId/tasks/:taskId', async (req, res) => {
  const { listId, taskId } = req.params;

  try{
    const todo = await db.collection("lists").updateOne(
      { id: listId  },{ $pull: { tasks: { id: parseInt(taskId) } } }
    );
    
    if (todo.matchedCount === 0) {
      return res.status(404).json({ error: 'list not' });
    }
  } catch(err){console.log(err)}  


  res.status(201).json({ message: 'Task deleted successfully' });
});

app.delete('/api/deletelists/:listId', async (req, res) => {
  const { listId } = req.params;

  try{
    const todo = await db.collection("lists").deleteOne(
      { id: listId  }
    );
    
    if (todo.deletedCount === 0) {
      return res.status(404).json({ error: 'list not found' });
    }
  } catch(err){console.log(err)}

  res.status(201).json({ message: 'List deleted successfully' });
}); 

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Todo API is running!', listsCount: todoLists.length });
});

// Start server
connectDB().then(()=>{app.listen(3000, () => {
  console.log(`Server running on http://localhost:3000`);
});})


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














// Create a MongoClient with a MongoClientOptions object to set the Stable API version

