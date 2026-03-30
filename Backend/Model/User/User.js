const { DataTypes } = require("sequelize");
const sequelize = require("../../DbConfigue/connectiondb.js");

const User= sequelize.define("User", {
  id:{
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },  
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM("admin", "user"),
    defaultValue: "user",
  },
  address: {
    type: DataTypes.STRING,
    allowNull: false,
  },
 cretedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  }},
  {
    tableName: "User",
    timestamps: false,

});

module.exports = {User};
