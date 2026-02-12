const express = require('express');
const app = express();
require('dotenv').config();
require("./Models/db.js");
const bodyParser = require('body-parser');
const cors = require('cors');
const AuthRouter = require('./Routes/AuthRouter.js');
const ProductRouter = require('./Routes/ProductRouter.js');
const ExpenseRouter = require('./Routes/ExpenseRouter.js');
const PORT = process.env.PORT || 8080;

app.get('/ping' ,(req,res) => {
    res.send('pong');
});
app.use(bodyParser.json());
app.use(cors());
app.use('/auth',AuthRouter);
app.use('/products', ProductRouter);
app.use('/expenses' , ExpenseRouter);

app.listen(PORT, () => {
    console.log(`server is running now at port ${PORT}`);
});
