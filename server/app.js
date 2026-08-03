if  (process.env.NODE_ENV !== 'production') {
    require('dotenv').config()
}
const express = require('express');
const app = express()
const router = require('./routes')

app.use(express.urlencoded({extended : true}))
app.use(express.json())

app.get('/', (req,res) => {
    res.status(200).json({message : 'Welcome to our apps'})
})

app.use('/', router)

module.exports = app