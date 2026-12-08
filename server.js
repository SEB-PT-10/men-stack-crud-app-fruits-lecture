const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const mongoose = require('mongoose')
const morgan = require('morgan')
const app = express()

// mongoose/mongodb connection
mongoose.connect(process.env.MONGODB_URI)

mongoose.connection.on('connected', () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})

app.use(morgan('dev'))
// can interperet our form data
app.use(express.urlencoded({ extended: false }))
app.use(express.static('public'))

const fruits = []

app.get('/', (req, res) => {
    res.render('home.ejs')
})

app.get('/nabila/new', (req, res) => {
    res.render('fruits/new.ejs')
})

app.post('/fruits', (req, res) => {
    
    if (req.body.isReadyToEat === 'on') {
        req.body.isReadyToEat = true
    } else {
        req.body.isReadyToEat = false
    }
    
    fruits.push(req.body)
    console.log(fruits)
    res.redirect('/fruits')
})

app.get('/fruits', (req, res) => {
    res.render('fruits/index.ejs', {
        fruits: fruits
    })
})

app.listen(3000, () => {
    console.log('Listening on port 3000')
})