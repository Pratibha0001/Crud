const express = require("express")
const hbs = require("hbs")


const Router = require("./routes/Router")
require("./db.connect")


const app = express()
app.use(express.urlencoded({extended:true}))

app.set("view engine", "hbs")



hbs.registerPartials("./views/partials")
app.use("",Router)

app.listen(8000,()=>console.log("Server running at http://localhost:8000"))