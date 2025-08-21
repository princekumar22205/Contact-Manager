const express = require("express");
const errorHandler = require("./middleware/errorHandler");
const connectDb = require("./config/dbconnection");
const dotenv = require("dotenv").config();

connectDb();
const app=express();

const port= process.env.PORT || 5000;

app.use(express.json());/*THIS IS CALLED  "PARSES". It makes that data available in req.body so you can work with it
It doesn't "show" the data - it just makes it accessible to your server code*/
app.use("/api/contacts",require("./routes/contactRoutes"));
app.use("/api/users",require("./routes/userRoutes"));
app.use(errorHandler);

app.listen(port,()=>{
    console.log(`i am running on port ${port}`);
});