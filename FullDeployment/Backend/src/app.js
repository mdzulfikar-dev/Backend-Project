const express = require('express')
const noteModel = require('./models/note.models')


const app = express()

app.use(express.json())
const cors = require('cors')
const path = require('path')
app.use(express.static('./public'))
app.use(cors())
app.post('/notes', async (req,res)=>{
    const {name,roll,details} = req.body;
    const note = await noteModel.create({
        name,roll,details

    })

    res.status(201).json({
        message:"note created successfully",
        note
    })
})

app.get('https://backend-project-z9ks.onrender.com/notes', async(req,res)=>{
    const note = await noteModel.find()
    res.status(200).json({
        message:"fetched all the notes",
        note
    })
})

app.delete('https://backend-project-z9ks.onrender.com/notes/:id', async(req,res)=>{
    const id = req.params.id
    
    

    const note = await noteModel.findByIdAndDelete(id)
    
    res.status(200).json({
        message:"note deleted successfully",
        note
    })
})

app.patch('https://backend-project-z9ks.onrender.com/notes/:id', async (req,res)=>{
    const id = req.params.id
    const {name,roll,details} = req.body
    const note = await noteModel.findByIdAndUpdate(id,{name,roll,details})
    res.status(201).json({
        message:"notes updated successfully",
        note
    })
    
})

app.use("*names",(req,res)=>{
   res.sendFile(path.join(__dirname,"..","./public/index.html"))
})


module.exports = app