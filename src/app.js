const express = require("express");
const { connectDb } = require("./config/database");
const { Product } = require("./model/product");
const app = express();
const port = 5000;


// middleware to parse json
app.use(express.json());

// Log the request method and URL to the console using app.use().
app.use("/", (req, res, next)=>{
    console.log(`request method : ${req.method} and request url : ${req.url}`);
    next();
});


// POST /products: Create a new product
app.post("/products", async (req, res) => {
    try {
        if(!req.body.price){
            throw new Error("price is mandetory");
        }
        
        const newProduct = await Product.create(req.body);
        res.status(201).json({
            message: "product added",
            list: newProduct
        });
    } catch (err) {
        res.status(400).send(err.message);
    }
});

// GET /products: Fetch all products.
app.get("/products", async (req, res) => {
    try {
        const allProduct = await Product.find({});
        res.status(201).json({
            message: "product added",
            list: allProduct
        });
    } catch (err) {
        res.status(400).send(err.message);
    }
});


// GET /products/query: Use req.query to filter by category (e.g., /products/query?cat=keyboard).
app.get("/products/query", async (req, res) => {
    const category = req.query.cat;
    try {
        const filterProduct = await Product.find(
            { name: category }
            // { $gte: { price: 200 } }
        );
        if (!filterProduct) {
            res.status(404).send("product not found");
        }
        else {
            res.status(201).json({
                list: filterProduct
            });
        }
    } catch (err) {
        res.status(400).send(err.message);
    }
});


// PATCH /products/:id: Update price using req.params
app.patch("/products/:id", async (req, res) => {
    const Id = req.params.id;
    try {
        let isUpdate = Object.keys(req.body).every((elem) => {
            return ["price"].includes(elem)
        });

        if (!isUpdate) {
            throw new Error("This cannot be updated");
        }

        const updateProduct = await Product.findByIdAndUpdate(
            { _id: Id },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        res.json({
            message: "product updated",
            list: updateProduct
        });


    } catch (err) {
        res.status(400).send(err.message);
    }
});


// /products/:id: Delete a product by ID.
app.delete("/products/:id", async (req, res) => {
    const deleteId = req.params.id;
    try {
        const deleteProduct = await Product.findByIdAndDelete(
            { _id: deleteId }
        )

        if (!deleteProduct) {
            throw new Error("Product is already deleted");
        }
        else {
            res.send("product deleted");
        }
    } catch (err) {
        res.status(400).send(err.message);
    }
});




connectDb()
    .then(() => {
        app.listen(port, () => {
            console.log(`app listen at port ${port}`);
        });
    })
    .catch((err) => {
        console.err(err.message);
    })