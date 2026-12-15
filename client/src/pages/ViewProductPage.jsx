import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const FALLBACK_IMAGE = "https://via.placeholder.com/250";

function ViewProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const getProductById = async () => {
      try {
        setIsError(false);
        setIsLoading(true);
        const response = await axios.get(
          `http://localhost:4001/products/${productId}`
        );
        const productData = response.data?.data ?? response.data;
        setProduct(productData);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching product:", error);
        setIsError(true);
        setIsLoading(false);
      }
    };

    if (productId) {
      getProductById();
    }
  }, [productId]);

  return (
    <div>
      <h1>View Product Page</h1>

      {isLoading && <p>Loading...</p>}
      {isError && <p>Failed to load product.</p>}

      {!isLoading && !isError && product && (
        <div className="view-product-container">
          <img
            src={product.image || FALLBACK_IMAGE}
            alt={product.name || "product image"}
            width="250"
            height="250"
            onError={(event) => {
              event.currentTarget.src = FALLBACK_IMAGE;
            }}
          />
          <h2>{product.name}</h2>
          <p>Price: {product.price}</p>
          <p>{product.description}</p>
        </div>
      )}

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;