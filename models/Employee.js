const mongoose = require("mongoose")
const EmployeeSchema = new mongoose.Schema({
  name:{
type:String,
required:[true,"Employee Name is Mandatory"]
},
email:{
type:String,
required:[true,"Employee Email is Mandatory"]
},
phone:{
type:String,
required:[true,"Employee Phone Number is Mandatory"]
},
dsg:{
type:String,
required:[true,"Employee dsg is Mandatory"]
},
salary:{
type:Number,
required:[true,"Employee Salary is Mandatory"]
},
city:{
type:String
},
state:{
type:String
},
})
const Employee = new mongoose.model("Employee", EmployeeSchema)

module.exports = Employee