const express = require('express');
const dotenv = require('dotenv');
const db = require('./config/database');
const { User, Post, Comment } = require('./models');

dotenv.config();
const app = express();
app.use(express.json());

// Routes
app.use('/auth', require('./routes/auth'));
app.use('/users', require('./routes/users'));
app.use('/posts', require('./routes/posts'));
app.use('/comments', require('./routes/comments'));

const PORT = process.env.PORT || 3000;

async function start(){
  try{
    await db.authenticate();
    await db.sync();
    console.log('DB connected and synced');
    app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));
  }catch(err){
    console.error('Failed to start', err);
    process.exit(1);
  }
}

start();

module.exports = app;
