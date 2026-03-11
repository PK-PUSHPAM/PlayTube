import express from "express"
const app = express()
const port = 3002;
app.get("/test", (req,res) => { 
    res.send("hello !")
})

app.listen(port, () => {
    console.log(`http://localhost:${port}`)
})