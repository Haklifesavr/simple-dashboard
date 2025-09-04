const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const stats = {
    users: 1250,
    messages: 8940,
    servers: 12,
    uptime: "99.9%"
}

const users = [
    { id: 1, name: 'Alice', status: 'online', messages: 145},
    { id: 2, name: 'Bob', status: 'offline', messages: 89},
    { id: 3, name: 'Charlie', status: 'away', messages: 234 }
];

app.get('/api/stats', (req, res) => {
    res.json({
        ...stats,
        users: stats.users + Math.floor(Math.random() * 10),
        messages: stats.messages + Math.floor(Math.random() * 50)
    });
});

app.get('/api/users', (req, res) => {
    res.json(users);
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

app.listen(3001, () => {
    console.log('Server is running on http://localhost:3001');
});