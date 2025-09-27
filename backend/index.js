const express = require('express')
const app = express()
const cors = require('cors')
const bodyParser = require('body-parser')
const port  = 3000
const rootRouter = require('./routes/index')

app.use(cors()) // globally defining the cors middleware
app.use(express.json()) // globally defining the body-parser middleware as this is common in express v 4.16 and up, we can also use app.use(bodyParser.json()) 
app.use("/api/v1",rootRouter)//app.use is used for creating/running middlewares before the function & also used to route requestes starting with a certain substring
                            // any requests coming to /api/v1/ will be routed to rootRouter

app.get("/checking",(req,res)=>{
    res.send("checking checking !!!");
})

app.listen(port,()=>{
    console.log(`server is up & listening on port ${port}`)
})
