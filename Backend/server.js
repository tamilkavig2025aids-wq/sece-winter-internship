const express = require('express')
const app=express()
const cors=require('cors')
require('dotenv').config()
const helmet=require('helmet')
const mongoose=require('mongoose') 
const connectDB=require('./config/db')
const errorHandler=require('./middleware/errorMiddleware')
connectDB()
app.use(cors())
app.use(helmet())
app.use(express.json()) //access data from req it will convert raw data into json format
app.use('/tasks',require('./routes/taskRoutes'))
app.use('/api',require('./routes/uploadRoutes'))

app.get('/api', (req,res)=>{
    console.log(res.getHeaders());
    res.send("Get api working")
})

app.use(errorHandler)
app.listen(3000,()=>{
    console.log('server running on 3000');
})
