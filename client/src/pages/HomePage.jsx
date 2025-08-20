import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [isError, setIsError] = useState(null);
  const [isLoading, setIsLoading] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const getProducts = async () => {
    try {
      setIsError(false);
      setIsLoading(true);
      const results = await axios("http://localhost:4001/products");
      setProducts(results.data.data);
      setIsLoading(false);
    } catch (error) {
      setIsError(true);
      setIsLoading(false);
      console.error("Error fetching products:", error);
    }
  };

  const handleDelete = async (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        setDeletingProduct(productId);
        await axios.delete(`http://localhost:4001/products/${productId}`);
        
        // Update local state immediately for better UX
        setProducts(prevProducts => prevProducts.filter(product => product.id !== productId));
        
        // Show success message
        alert("Product deleted successfully!");
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("Failed to delete product. Please try again.");
        
        // Refresh the list to ensure consistency
        getProducts();
      } finally {
        setDeletingProduct(null);
      }
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  // Refresh products when returning from create/edit page
  useEffect(() => {
    if (location.pathname === "/") {
      getProducts();
    }
  }, [location.pathname]);

  return (
    <div>
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
        <Link to="/product/create">
          <button>Create Product</button>
        </Link>
      </div>
      
      {isLoading ? (
        <div className="loading">Loading products...</div>
      ) : isError ? (
        <div className="error">Failed to load products. Please refresh the page.</div>
      ) : products.length === 0 ? (
        <div style={{ textAlign: "center", padding: "50px", fontSize: "24px", color: "var(--primary-color)" }}>
          No products found. Create your first product!
        </div>
      ) : (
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
                      e.target.src = "https://via.placeholder.com/250/250?text=No+Image";
                    }}
                  />
                </div>
                <div className="product-detail">
                  <h1>Product name: {product.name}</h1>
                  <h2>Product price: ${product.price.toLocaleString()}</h2>
                  <p>Product description: {product.description}</p>
                  <div className="product-actions">
                    <Link to={`/product/view/${product.id}`}>
                      <button className="view-button">View</button>
                    </Link>
                    <Link to={`/product/edit/${product.id}`}>
                      <button className="edit-button">Edit</button>
                    </Link>
                  </div>
                </div>

                <button 
                  className="delete-button" 
                  onClick={() => handleDelete(product.id)}
                  title="Delete product"
                  disabled={deletingProduct === product.id}
                  style={{
                    opacity: deletingProduct === product.id ? 0.6 : 1,
                    cursor: deletingProduct === product.id ? "not-allowed" : "pointer"
                  }}
                >
                  {deletingProduct === product.id ? "..." : "x"}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default HomePage;
