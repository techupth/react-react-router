import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";

function ViewProductPage() {
  const [product, setProduct] = useState(null);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const { productId } = useParams();
  const navigate = useNavigate();

  const getProduct = async () => {
    try {
      setIsError(false);
      setIsLoading(true);
      setErrorMessage("");
      
      const response = await axios.get(`http://localhost:4001/products/${productId}`);
      setProduct(response.data.data);
      setIsLoading(false);
    } catch (error) {
      setIsError(true);
      setIsLoading(false);
      console.error("Error fetching product:", error);
      
      if (error.response?.status === 404) {
        setErrorMessage("Product not found. It may have been deleted.");
      } else {
        setErrorMessage("Failed to load product. Please try again.");
      }
    }
  };

  useEffect(() => {
    if (productId) {
      getProduct();
    }
  }, [productId]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(`http://localhost:4001/products/${productId}`);
        alert("Product deleted successfully!");
        navigate("/");
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("Failed to delete product. Please try again.");
      }
    }
  };

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  if (isError || !product) {
    return (
      <div>
        <div className="error">Product not found</div>
        <Link to="/">
          <button>Back to Home</button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <div className="product-image">
          <img 
            src={product.image || "https://via.placeholder.com/400x400"} 
            alt={product.name}
            width="400"
            height="400"
          />
        </div>
        <div className="product-info">
          <h2>{product.name}</h2>
          <p className="price">Price: ${product.price}</p>
          <p className="description">{product.description}</p>
          <div className="product-actions">
            <Link to={`/product/edit/${product.id}`}>
              <button className="edit-button">Edit Product</button>
            </Link>
            <button 
              onClick={handleDelete}
              style={{ 
                backgroundColor: "#ff4444", 
                borderColor: "#cc0000",
                marginRight: "15px"
              }}
            >
              Delete Product
            </button>
            <Link to="/">
              <button>Back to Home</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewProductPage;
