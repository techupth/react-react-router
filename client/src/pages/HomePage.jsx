import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [isError, setIsError] = useState(null);
  const [isLoading, setIsLoading] = useState(null);
  const navigate = useNavigate();

  const getProducts = async () => {
    try {
      setIsError(false);
      setIsLoading(true);
      const results = await axios("http://localhost:4001/products");
      setProducts(results.data.data);
      setIsLoading(false);
    } catch (error) {
      setIsError(true);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const handleDelete = async (productId) => {
    try {
      await axios.delete(`http://localhost:4001/products/${productId}`);
      getProducts(); // Refresh the list after deletion
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  return (
    <div>
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
        <Link to="/products/create">
          <button>Create Product</button>
        </Link>
      </div>
      <div className="product-list">
        {products.map((product) => {
          return (
            <div key={product.id} className="product">
              <div className="product-preview">
                <img
                  src={product.image || "https://via.placeholder.com/250/250"}
                  alt={product.name}
                  width="250"
                  height="250"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/250/250";
                  }}
                />
              </div>
              <div className="product-detail">
                <h1>Product name: {product.name} </h1>
                <h2>Product price: {product.price}</h2>
                <p>Product description: {product.description} </p>
                <div className="product-actions">
                  <Link to={`/products/${product.id}`}>
                    <button className="view-button">View</button>
                  </Link>
                  <Link to={`/products/${product.id}/edit`}>
                    <button className="edit-button">Edit</button>
                  </Link>
                </div>
              </div>

              <button 
                className="delete-button" 
                onClick={() => handleDelete(product.id)}
              >
                x
              </button>
            </div>
          );
        })}
      </div>
      {isError ? <h1>Request failed</h1> : null}
      {isLoading ? <h1>Loading ....</h1> : null}
    </div>
  );
}

export default HomePage;
