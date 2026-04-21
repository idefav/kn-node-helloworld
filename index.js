const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());

// 内存数据库
let todos = [
    { id: 1, task: 'Learn Knative', completed: true },
    { id: 2, task: 'Deploy with Node Generic Runner', completed: false }
];

// 获取列表
app.get('/api/todos', (req, res) => {
    res.json(todos);
});

// 添加任务
app.post('/api/todos', (req, res) => {
    const newTodo = {
        id: todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1,
        task: req.body.task,
        completed: false
    };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

// 删除任务
app.delete('/api/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    todos = todos.filter(t => t.id !== id);
    res.json({ status: 'ok' });
});

// 挂载静态文件
app.use(express.static(path.join(__dirname, 'static')));

const port = process.env.PORT || 8080;
app.listen(port, '0.0.0.0', () => {
    console.log(`Node.js ToDoList running at http://0.0.0.0:${port}`);
});
