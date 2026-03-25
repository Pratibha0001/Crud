const EmployeeRouter = require("express").Router()
const{encoder} =require("../middlewares/index")
const { 
  homePage, 
  createPage,
  storePage,
  deleteRecord,
  editRecord,
  updatePage,
} = require("../controllers/EmployeeController")

EmployeeRouter.get("/",homePage)
EmployeeRouter.get("/create",createPage)
EmployeeRouter.post("/store",encoder,storePage)
EmployeeRouter.get("/delete/:_id",deleteRecord)
EmployeeRouter.get("/edit/:_id",editRecord)
EmployeeRouter.post("/update/:_id",encoder,updatePage)

module.exports = EmployeeRouter