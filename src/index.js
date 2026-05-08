const express = require('express');
const morgan = require('morgan');
const handlebars = require('express-handlebars');

const app = express();
app.use(morgan('combined'));
app.engine('handlebars', handlebars.engine());
app.set('view engine', 'handlebars');
app.set('views', './src/resource/views');
const port = 3000;
app.get('/', (req, res) => {
    res.render('home');
})
app.get('/about', (req, res) => {
    res.render('about',
        {
            name: 'Son',
            age: 20
        }
    );
})
app.listen(port, () => console.log(`Example app listening at http://localhost:${port}`));

// const express = require('express')
// const app = express();
// const port = 3000

// function delay(ms) {
//     return new Promise(resolve => setTimeout(resolve, ms))
// }
// app.get('/data', (req, res) => {
//     const mess = 'Data loaded'
//     delay(2000).then(() => {
//         return res.json({
//             'message': mess
//         })
//     })

// })
// app.listen(port, () => {
//     console.log(`Example app listening at http://localhost:${port}`)
// })

// const express = require('express');
// const app = express();
// const port = 3000;

// // Middleware để đọc JSON từ body
// app.use(express.json());

// // Fake database
// let users = [
//     { id: 1, name: "Son" },
//     { id: 2, name: "Nam" }
// ];

// // 1. GET ALL USERS
// app.get('/user', (req, res) => {
//     return res.json(users);
// });

// // 2. GET USER BY ID
// app.get('/users/:id', (req, res) => {
//     const id = Number(req.params.id);
//     const user = users.find(u => u.id === id);

//     if (!user) {
//         return res.status(404).json({ error: "User not found" });
//     }

//     return res.json(user);
// });

// // 3. CREATE USER
// app.post('/users', (req, res) => {
//     const { name } = req.body;

//     if (!name) {
//         return res.status(400).json({ error: "Name is required" });
//     }

//     const newUser = {
//         id: users.length + 1,
//         name
//     };

//     users.push(newUser);

//     return res.status(201).json(newUser);
// });

// // 4. UPDATE USER
// app.put('/users/:id', (req, res) => {
//     const id = Number(req.params.id);
//     const { name } = req.body;

//     const user = users.find(u => u.id === id);

//     if (!user) {
//         return res.status(404).json({ error: "User not found" });
//     }

//     user.name = name || user.name;

//     return res.json(user);
// });

// // 5. DELETE USER
// app.delete('/users/:id', (req, res) => {
//     const id = Number(req.params.id);

//     const index = users.findIndex(u => u.id === id);

//     if (index === -1) {
//         return res.status(404).json({ error: "User not found" });
//     }

//     users.splice(index, 1);

//     return res.json({ message: "Deleted successfully" });
// });

// app.listen(port, () => {
//     console.log(`Server running at http://localhost:${port}`);
// });