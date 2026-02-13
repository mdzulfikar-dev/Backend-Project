const mongoose = require('mongoose')
const noteSchema = new mongoose.Schema({
    name:String,
    roll:Number,
    details: String
})

const noteModel = mongoose.model("employeeDetails",noteSchema)

module.exports = noteModel;