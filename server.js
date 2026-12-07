const express = require('express')
const morgan = require('morgan')
const app = express()

app.use(morgan('dev'))
// can interperet our form data
app.use(express.urlencoded({ extended: false }))
app.use(express.static('public'))

app.get('/', (req, res) => {
    res.render('home.ejs')
})

app.get('/fruits/new', (req, res) => {
    res.render('fruits/new.ejs')
})

app.listen(3000, () => {
    console.log('Listening on port 3000')
})