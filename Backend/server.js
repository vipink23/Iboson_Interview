const express = require('express');
const app = express();
const path = require('path');
require('dotenv').config();

const port = process.env.PORT || 3000;

const bodyParser = require('body-parser');
const cors = require('cors');

const sequelize = require('../Backend/DbConfigue/connectiondb.js');
const errorHandler = require('./MiddleWare/ErrorHandler.js');

const UserRoutes = require("./Routes/User/User.js");
const ProductRoutes = require("./Routes/Product/Product.js");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/Upload', express.static(path.join(__dirname, 'Upload')));

app.use("/api", UserRoutes);
app.use("/api", ProductRoutes);

app.use(errorHandler);

async function serverStart() {
  try {
    await sequelize.authenticate();

    // ✅ FIX: removed force: true
    await sequelize.sync(); 

    console.log('Connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
}

serverStart();

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});