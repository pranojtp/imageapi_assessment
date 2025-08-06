const express=require('express')
const app=express()
const router=express.Router()
const Image=[{"id":1,"imagename":"car","imageurl":"img1","imagedetails":"wide image"},
    {"id":2,"imagename":"bike","imageurl":"img2","imagedetails":"portrait image"},
    {"id":3,"imagename":"bus","imageurl":"img3","imagedetails":"large image"}
]

router.get('/',(req,res)=>{
    res.send(Image)
})

router.post('/insert',(req,res)=>{
    Image.push(req.body)
    res.send(Image)
})
router.put('/update/:id',(req,res)=>{
    const userIndex=Image.findIndex(u=>u.id===req.params.id)
    Image.splice(userIndex,1,req.body)
    res.send(Image)
})
router.delete('/delete/:id',(req,res)=>{
    const userIndex=Image.findIndex(u=>u.id===req.params.id)
    Image.splice(userIndex,1)
    res.send(Image)
})
module.exports=router