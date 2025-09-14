const express = require('express');
const app = express()
const mongoose = require('mongoose')
const bodyparser = require('body-parser')
const cors = require('cors');
require('dotenv').config();
const Database = process.env.DATABASE_URI;
const PORT = 8000;

mongoose.connect(Database).then(() => {
    console.log("✅ Database Connected Successfull !!");
})

app.use(cors());
app.use(bodyparser.json());
app.use(bodyparser.urlencoded({extended:true}));

app.get("/", (req, res) => {
    res.send("server is running at port 3000")
    res.end();
})

const stripeRoute = require("./routes/stripteRoute")

app.use('/api',stripeRoute)

app.listen(PORT,()=>{
    console.log(`Server run on port ${PORT}`)
})

