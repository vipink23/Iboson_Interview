const { Product } = require("../../Model/Product/Product.js");

const Createproduct = async (req, res, next) => {
  const file = req.files;
  const files = file?.map((file) => file.filename);
  try {
    const response = await Product.create({
      ...req.body,
      image: files,
    });

    console.log(response, "response");

    res.status(200).json({ status: true, msg: "Product Added Successfully" });
  } catch (error) {
    next(error);
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error("Error fetching products:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      error: error.message,
    });
  }
};

const GetProductsbyId = async (req, res , next) => {
  try {
    const { id } = req.params;
    const resp = await Product.findByPk(id);
    if(!resp){
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    return res.status(200).json({
      success: true,
      data: resp,
    });

  } catch (error) {
    next(error);
  }
};

module.exports = { Createproduct, getAllProducts , GetProductsbyId};
