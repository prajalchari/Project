const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT;
const configureDb = require('./config/db');
configureDb();
const { config } = require('dotenv');

const userCtlr = require('./app/controllers/user-conroller');

const postCtlr = require('./app/controllers/post-controller');

app.use(cors());
app.use(express.json());

app.post('/user/register',userCtlr.register);
app.post('/user/login',userCtlr.login);

app.post('/user/post',postCtlr.create);

app.listen(port,()=>{
    console.log("Server is running on port ",port);
    
})
