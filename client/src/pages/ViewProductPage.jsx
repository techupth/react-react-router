import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";

function ViewProductPage() {
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(`http://localhost:4001/products/${id}`);
        setProduct(response.data.data);
        setIsLoading(false);
      } catch (error) {
        setIsError(true);
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (isLoading) return <h1>Loading...</h1>;
  if (isError) return <h1>Product not found</h1>;
  if (!product) return <h1>No product data</h1>;

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <div className="product-preview">
          <img
            src={product.image || "https://via.placeholder.com/350/350"}
            alt={product.name}
            width="350"
            height="350"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/350/350";
            }}
          />
        </div>
        <div className="product-detail">
          <h2>{product.name}</h2>
          <p><strong>Price:</strong> ${product.price}</p>
          <p><strong>Description:</strong> {product.description}</p>
          <div className="product-actions">
            <Link to={`/products/${product.id}/edit`}>
              <button className="edit-button">Edit Product</button>
            </Link>
          </div>
        </div>
      </div>
      <button className="back-button" onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
