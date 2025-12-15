const express = require('express')
const app = express()
const path = require('path')
const userModel = require('./models/user')
const mongoose = require('mongoose')

mongoose.connect('mongodb://127.0.0.1:27017/userData')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err))

app.set("view engine", "ejs")
app.use(express.json())
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'public')))

app.get('/', (req, res) => {
    res.render("index")
})
app.get('/read', async (req, res) => {
    try {
        let allusers = await userModel.find()
        res.render("read", { allusers })
    } catch (err) {
        console.error(err)
        res.status(500).send('Server error')
    }
})



app.post('/create', async (req, res) => {
    try {
        let { name, email, image } = req.body;
        await userModel.create({ name, email, image });
        res.redirect('/read');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
})

app.get('/edit/:id', async (req, res) => {
    try {
        let user = await userModel.findById(req.params.id)
        if (!user) return res.status(404).send('User not found')
        res.render('edit', { user })
    } catch (err) {
        console.error(err)
        res.status(500).send('Server error')
    }
})

app.post('/update/:id', async (req, res) => {
    try {
        let { name, email, image } = req.body
        await userModel.findByIdAndUpdate(req.params.id, { name, email, image })
        res.redirect('/read')
    } catch (err) {
        console.error(err)
        res.status(500).send('Server error')
    }
})

app.get('/delete/:id', async (req, res) => {
    try {
        await userModel.findByIdAndDelete(req.params.id)
        res.redirect('/read')
    } catch (err) {
        console.error(err)
        res.status(500).send('Server error')
    }
})



app.listen(3000, () => console.log('Server listening on http://localhost:3000'))