const express = require("express");
const validator = require("./middleware/validator.middleware");

const app = express();
app.use(express.json());

app.post("/register", validator.validateRegistration, (req, res) => {
    const { username, email, password } = req.body;
    // Handle registration logic here
    res.status(201).json({ message: "User registered successfully" });
});

app.post("/register",(req, res)=>{

    const { username, email, password } = req.body;

    res.status(201).json({ message: "User registered successfully" });
});




app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
})