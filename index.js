// const express = require('express')
// const app = express()
// const port = 3000

// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })


const express = require('express')
const app = express()
const port = 3000

app.get('/',(req,res)=>{
res.send("Hello world")
})

app.get('/twitter',(req,res)=>{
    res.send("Hi iam twitter")
})

app.listen(port,()=>{
    console.log(`Hello am listening you ${port}`)
})