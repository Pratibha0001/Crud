require("mongoose").connect("mongodb://localhost:27017/Employee_CRUD")
.then(()=>{
  console.log("Database is connected")
})
.catch(error=>{
  console.log("Error", error)
})