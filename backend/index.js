const express = require('express');
const mongoose = require('mongoose');
const app = express();
const cors = require('cors');
const port = 4000;

const mongodburl = "mongodb+srv://ankitsinghksr:ankitsinghksr@ankitsingh.tgs7cmu.mongodb.net/form";

app.use(cors());
app.use(express.json());
app.use("/", require("./routers/approuter"));


function connectDB(){
    try {
        mongoose.connect(mongodburl);
        console.log("connect mongodb");
    } catch (error) {
        console.log("not connect mongodb");
    }
}
connectDB();


app.listen(port , () => {
    console.log(`server is running on port:${port}`);
});