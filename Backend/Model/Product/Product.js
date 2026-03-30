const {DataTypes} = require("sequelize");
const sequelize = require("../../DbConfigue/connectiondb.js");

const Product = sequelize.define("Product", {
id:{
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  }, 
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  slug: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  discountPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  stock: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },

  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  image: {
    // type: DataTypes.ARRAY(DataTypes.STRING),
    type: DataTypes.JSON,
    allowNull: false,
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  },
  {
    tableName: "products",
    timestamps: false,
  });


module.exports = {Product}
