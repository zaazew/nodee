let express=require('express');
let app=express();
app.get('/',(req,res)=>{
    res.json([
  { "id": 1, "name": "Daenerys Targaryen", "age": 23 },
  { "id": 2, "name": "Dexter Morgan", "age": 35 },
  { "id": 3, "name": "Mickey Mouse", "age": 89 }
]);
});

app.listen(3000,()=>{
    console.log("İşləyir");
});