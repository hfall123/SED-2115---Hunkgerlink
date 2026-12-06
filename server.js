const express = require('express');
const cors = require('cors');

const { MongoClient } = require('mongodb');
// const client = new MongoClient('mongodb://127.0.0.1:27017');

// MongoDB Atlas connection string
const uri = 'mongodb+srv://sed2115_final_proj:hungerlinkmongodb23248@cluster0.3vgpp09.mongodb.net/hungerlink';
const client = new MongoClient(uri, {
  serverSelectionTimeoutMS: 5000,
});
//

const db = client.db('blog');
const posts = db.collection('posts');

const app = express();
// const PORT = 3000;
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Allows requests from your client
app.use(express.json()); // Parses incoming JSON request bodies

//server the client side website
app.use(express.static("."));

//post
app.post('/posts', async(req, res) => {
  const { name, skill,time, description, experiance } = req.body;

  const results = await posts.find().toArray();

  const newPost = {
    id: results.length ? results[results.length - 1].id + 1 : 1,
    name: name,
    skill: skill,
    time:time,
    description: description,
    experiance:experiance,
  };

  await posts.insertOne(newPost);

  res.status(201).json(newPost);
});

//get all
app.get('/posts', async(req, res) => {
  const results = await posts.find().toArray();

  res.json(results);
});

//put
app.put('/posts/:id', async(req, res) => {
  const id = parseInt(req.params.id);
  const { name, skill,time, description, experiance } = req.body;

  const result = await posts.replaceOne(
    { id: id },
    { id:id, name, skill,time, description, experiance }
  );
  if (result.matchedCount === 0) {
    return res.status(404).json({ message: 'Post not found' });
  }

  const updatedPost = await posts.findOne({ id: id });
  res.json(updatedPost);
});

//delete
app.delete('/posts/:id', async (req, res) => {
  const id = parseInt(req.params.id);

  const result = await posts.deleteOne({ id: id });

  if (result.deletedCount === 0) {
    return res.status(404).json({ message: 'Post not found' });
  }

  res.status(200).json({ message: `Post ${id} deleted successfully` });
});

async function startServer() {
  await client.connect();

  console.log('Connected to MongoDB');

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
