const express = require('express');
const { connectDatabase } = require('./database/database');
const User = require('./models/userModel');

const app = express();
app.use(express.json());

app.get('/getAllUsers', async (req, res) => {
    const users = await User.find({});
    res.send(users);
});

app.post('/createUser', async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.send('user created succesfully');
});

app.patch('/updateUser/:id', async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, req.body);
  res.send('user updated successfully');
});

app.delete('/deleteUser/:id', async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.send('user deleted successfully');
});

setup();
async function setup() {
  await connectDatabase();
  app.listen(6600, () => {
    console.log('server is running on port 6600');
  });
}