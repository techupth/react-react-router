import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

let products = [
  {
    id: 1,
    name: "Fond - Neutral",
    price: 160,
    image: "http://dummyimage.com/350x350.png/dddddd/000000",
    description: "Morbi non quam nec dui luctus rutrum. Nulla tellus.",
  },
  {
    id: 2,
    name: "Pepper - Cubanelle",
    price: 7624,
    image: "http://dummyimage.com/350x350.png/cc0000/ffffff",
    description: "Nulla facilisi.",
  },
];

const app = express();
const port = 4001;
let id = 3;

app.use(cors());
app.use(bodyParser.json());

// Middleware for logging requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
});

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Product Management API",
    version: "1.0.0",
    endpoints: {
      "GET /products": "Get all products",
      "GET /products/:id": "Get product by ID",
      "POST /products": "Create new product",
      "PUT /products/:id": "Update product",
      "DELETE /products/:id": "Delete product"
    }
  });
});

// GET /products - Get all products
app.get("/products", (req, res) => {
  try {
    res.json({
      success: true,
      data: products,
      count: products.length
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
});

// GET /products/:id - Get product by ID
app.get("/products/:id", (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    
    if (isNaN(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    const product = products.find((p) => p.id === productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${productId} not found`
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
});

// POST /products - Create new product
app.post("/products", (req, res) => {
  try {
    const { name, price, image, description } = req.body;

    // Validation
    if (!name || !price || !image || !description) {
      return res.status(400).json({
        success: false,
        message: "All fields (name, price, image, description) are required"
      });
    }

    if (typeof name !== 'string' || name.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Name must be a non-empty string"
      });
    }

    if (typeof price !== 'number' || price <= 0) {
      return res.status(400).json({
        success: false,
        message: "Price must be a positive number"
      });
    }

    if (typeof image !== 'string' || image.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Image URL must be a non-empty string"
      });
    }

    if (typeof description !== 'string' || description.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Description must be a non-empty string"
      });
    }

    const newProduct = {
      id: id++,
      name: name.trim(),
      price: price,
      image: image.trim(),
      description: description.trim()
    };

    products.push(newProduct);
    
    console.log("New product created:", newProduct);
    
    res.status(201).json({
      success: true,
      message: "Product has been created successfully",
      data: newProduct
    });
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
});

// PUT /products/:id - Update product
app.put("/products/:id", (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const { name, price, image, description } = req.body;

    if (isNaN(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    const productIndex = products.findIndex((p) => p.id === productId);

    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${productId} not found`
      });
    }

    // Validation
    if (!name || !price || !image || !description) {
      return res.status(400).json({
        success: false,
        message: "All fields (name, price, image, description) are required"
      });
    }

    if (typeof name !== 'string' || name.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Name must be a non-empty string"
      });
    }

    if (typeof price !== 'number' || price <= 0) {
      return res.status(400).json({
        success: false,
        message: "Price must be a positive number"
      });
    }

    if (typeof image !== 'string' || image.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Image URL must be a non-empty string"
      });
    }

    if (typeof description !== 'string' || description.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: "Description must be a non-empty string"
      });
    }

    const updatedProduct = {
      id: productId,
      name: name.trim(),
      price: price,
      image: image.trim(),
      description: description.trim()
    };

    products[productIndex] = updatedProduct;
    
    console.log("Product updated:", updatedProduct);
    
    res.json({
      success: true,
      message: `Product ${productId} has been updated successfully`,
      data: updatedProduct
    });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
});

// DELETE /products/:id - Delete product
app.delete("/products/:id", (req, res) => {
  try {
    const productId = parseInt(req.params.id);

    if (isNaN(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    const productIndex = products.findIndex((p) => p.id === productId);

    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${productId} not found`
      });
    }

    const deletedProduct = products[productIndex];
    products = products.filter((p) => p.id !== productId);
    
    console.log("Product deleted:", deletedProduct);
    
    res.json({
      success: true,
      message: `Product ${productId} has been deleted successfully`,
      data: deletedProduct
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
});

// 404 handler for undefined routes
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error("Unhandled error:", error);
  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

app.listen(port, () => {
  console.log(`🚀 Server is running at http://localhost:${port}`);
  console.log(`📚 API Documentation available at http://localhost:${port}/`);
  console.log(`📦 Sample products loaded: ${products.length} items`);
});
