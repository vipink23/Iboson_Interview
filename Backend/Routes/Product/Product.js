const express = require('express');
const {upload} = require('../../MiddleWare/MulterMiddleware');
const routes = express.Router();
const {Createproduct , getAllProducts, GetProductsbyId} = require("../../Controller/Product/Product.js")

routes.post("/Createproduct",upload.array("image"),Createproduct);
routes.get("/Getallproducts", getAllProducts);
routes.get("/GetProductByid/:id",GetProductsbyId)


module.exports = routes