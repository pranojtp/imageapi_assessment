const express=require('express')
const app=express()
const port=3000
const userRoute=require('./userRoute')
app.use(express.json())
app.use('/api',userRoute)


app.listen(port,()=>{
    console.log(`app is listening at port${port}`)
})