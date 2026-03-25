const Employee = require("../models/Employee")
async function homePage(req,res){
  try{
let data = await Employee.find()
res.render("home.hbs",{
  title: "Home",
  data:data
})
  }catch(error){
    console.log(error)
res.render("home.hbs",{
  title: "Home",
  data:[]
  })
}
}

function createPage(req,res){
  res.render("create.hbs",{
    title: "Create",
    data:{},
    errorMessage:{
      name:"",
      email:"",
      phone:"",
      dsg:"",
      salary:"",
    
    }
  })
}

 async function storePage(req,res){
  try{
    var data = new Employee(req.body)
    await data.save()
    res.redirect("/")
  }catch(error){
    let errorMessage ={}
    error.errors.name? errorMessage.name = error.errors.name.message:""
    error.errors.email? errorMessage.email = error.errors.email.message:""
    error.errors.phone? errorMessage.phone = error.errors.phone.message:""
    error.errors.dsg? errorMessage.dsg = error.errors.dsg.message:""
    error.errors.salary? errorMessage.salary = error.errors.salary.message:""
res.render("create.hbs",{
    title: "Create", 
    data:data,
    errorMessage:errorMessage
    })
  }

}

async function deleteRecord(req,res){
  try{
let data = await Employee.findOne({_id:req.params._id})
await data.deleteOne()
res.redirect("/")
  }catch(error){
    console.log(error)
    res.redirect("/")
  }
}

async function editRecord(req,res){
  try{
let data = await Employee.findOne({_id:req.params._id})

 res.render("update.hbs",{
    title: "Edit",
    data:data,
    errorMessage:{
      name:"",
      email:"",
      phone:"",
      dsg:"",
      salary:"",
    }
    })
  }catch(error){
    console.log(error)
    res.redirect("/")
  }
}
async function updatePage(req,res){
  try{
var data = await Employee.findOne({_id:req.params._id})
if(data){
  data.name = req.body.name
  data.email = req.body.email
  data.phone = req.body.phone
  data.dsg = req.body.dsg
  data.salary = req.body.salary
  data.state = req.body.state
  data.city = req.body.city
  await data.save()
}
res.redirect("/")
  }catch(error){
    console.log(error)
    let errorMessage ={}
    error?.errors?.name? errorMessage.name = error?.errors?.name.message:""
    error?.errors?.email? errorMessage.email = error?.errors?.email.message:""
    error?.errors?.phone? errorMessage.phone = error?.errors?.phone.message:""
    error?.errors?.dsg? errorMessage.dsg = error?.errors?.dsg.message:""
    error?.errors?.salary? errorMessage.salary = error?.errors?.salary.message:""
res.render("update.hbs",{
    title: "Update", 
    data:data,
    errorMessage:errorMessage
    })
  }
}
  module.exports ={
  homePage: homePage,
  createPage:createPage,
  storePage:storePage,
  deleteRecord:deleteRecord,
  editRecord:editRecord,
  updatePage:updatePage

}