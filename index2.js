require('dotenv').config();
console.log(process.env.MONGO_URL);
const express = require('express');
const mongoose = require("mongoose");
const app = express();

const{adminRouter} = require("./Routes2/admin2");
const{userRouter} = require("./Routes2/user2");
const{courseRouter} = require("./Routes2/course2");

app.use(express.json());

app.use("/api/v1/admin",adminRouter);
app.use("/api/v1/user",userRouter);
app.use("/api/v1/course",courseRouter);

async  function main(){
await mongoose.connect(process.env.MONGO_URL);
    app.listen(3000);
    console.log("listening on port 3000");
}

main();