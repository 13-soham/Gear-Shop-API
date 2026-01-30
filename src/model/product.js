const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
    name : {
        type : String,
        required : true,
        maxLength : 30
    },
    price : {
        type : Number,
        required : true,
        min : 100
    },
    category : {
        type : String,
        required : true,
        validate(elem){
            if(!["male", "female", "child", "electronics", "food", "others"].includes(elem)){
                throw new Error("category is not valid");
            }
        }
    },
    inStock : {
        type : Boolean
    },
},{ timestamps : true});

const Product = mongoose.model("Product", productSchema);
module.exports = { Product }