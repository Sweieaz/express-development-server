const express = require('express');
const bodyParser = require('body-parser');
const { v4: uuid } = require('uuid');

const app = express();

app.use(bodyParser.json());

let users = [];

app.get('/api/users', (req, res) => {
  res.json(users);
});

app.get('/api/users/:id', (res, req) => {
  const user = users.find((u) => u.id === req.params.id);

  if (!user) {
    return res.statusCode(404).json({ message: 'User not found' });
  }
  res.json(user);
});

app.post('/api/users', (req, res) => {
  const newUser = {
    ...req.body,
    id: uuid(),
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

app.put('/api/users/:id', (res, req) => {
  const userIndex = users.findIndex((u) => u.id === req.params.id);

  if (userIndex === -1) {
    return res.status(404).json({ message: 'User not found' });
  }

  users[userIndex] = { ...users[userIndex], ...req.body };
  res.json(users[userIndex]);
});

app.delete('/api/users/:id', (res, req) => {
  users = users.filter((u) => u.id !== req.params.id);
  res.status(204).send();
});

const port = 3001;

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
