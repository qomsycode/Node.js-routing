const express = require('express');
const fs = require('fs'); 

const data_file = './data.json';

//initialize express app
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json()); 
// Middleware to parse URL-encoded bodies
app.use(express.urlencoded({ extended: true })); 

const readData = () => {
    const jsonData = fs.readFileSync(data_file);
    return JSON.parse(jsonData);
};

app.get('/data', (req, res) => {
    res.send(readData());
});

//routes
//methods
//GET request:fetch data from the server
//POST request:create a new resource on the server
//PUT request:update the entire resource
//DELETE request:delete a resource from the server
//PATCH request:only update specific fields


//we create 3 routes and call back functions for each route
app.get("/get-me-a-drink", (req, res)=>{
    res.send("Here is your drink");
    return "Here is your drink";
})

app.get("/get-me-a-pizza", (req, res)=>{
    res.send("Here is your pizza");
})

app.get("/get-me-a-burger", (req, res)=>{
    res.send("Here is your burger");
})

//controllers
//models


//POST request to create a new resource on the server
app.post("/create-post", (req, res)=>{
    //logic to create a user
    res.send("Post created successfully");
})

app.post("/create-name", (req, res)=>{
   const {name,age,genotype} = req.body;
   
   //logic to create a user
   res.send(
    `Name: ${name}, Age: ${age}, Genotype: ${genotype}  has been created successfully!`,
   );
   });


//PUT request to update the entire resource
app.put("/update-post", (req, res)=>{
    const name = "Qoyum v2";
    const age = 35;
    const genotype = "AS";
    console.log(`Name: ${name}, Age: ${age}, Genotype: ${genotype} has been updated successfully!`);
    res.send("Post has been updated successfully!");
});

app.patch("/update-name", (req, res)=>{
    const name = "Qoyum v3";
    res.send('Name : ${name} has been updated successfully!');
});

app.delete("/delete-post", (req, res)=>{
    res.send("Post has been deleted successfully!");
});





//start the server on the specified port
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});