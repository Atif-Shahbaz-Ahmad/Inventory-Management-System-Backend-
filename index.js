const express = require('express')
const app = express()
const port = 3000
const connection = require('./connection')

app.listen(port, () => {
    console.log(`Server Started`);
});

const bodyParser = require('body-parser') 
app.use(bodyParser.json())

app.use('/uploads', express.static('uploads'));

const authRoute = require('./routes/authRoute')
app.use('/auth', authRoute);

const productRoute = require('./routes/productRoute')
app.use('/products', productRoute);

const orderRoute = require('./routes/orderRoute')
app.use('/orders', orderRoute);

const inventoryRoute = require('./routes/inventoryRoute')
app.use('/inventory', inventoryRoute);

const returnRoute = require('./routes/returnRoute')
app.use('/returns', returnRoute);

const shipmentRoute = require('./routes/shipmentRoute');
app.use('/shipping', shipmentRoute);

