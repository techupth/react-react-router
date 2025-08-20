import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api"; // ถ้ามีไฟล์ api.js ใช้ axios instance

function ViewProductPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get(`/products/${productId}`)
      .then((res) => {
        setProduct(res.data.data); // ✅ ต้องเข้าถึง .data.data
      })
      .catch((err) => setError(err.message));
  }, [productId]);

  if (error) {
    return <p>เกิดข้อผิดพลาด: {error}</p>;
  }

  if (!product) {
    return <p>กำลังโหลดข้อมูล...</p>;
  }

  return (
    <div style={{ padding: "20px", backgroundColor: "#e9fbf9" }}>
      <h1 style={{ color: "#6b1a1a" }}>View Product Page</h1>

      <div
        style={{
          background: "#f6d7b3",
          borderRadius: "12px",
          padding: "16px",
          marginBottom: "16px",
          border: "2px solid #8b1d1d",
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "250px",
            height: "250px",
            borderRadius: "8px",
            marginBottom: "16px",
            objectFit: "cover",
          }}
        />
        <h2>
          <strong>Name:</strong> {product.name}
        </h2>
        <p>
          <strong>Price:</strong> {product.price} THB
        </p>
        <p>
          <strong>Description:</strong> {product.description}
        </p>
      </div>

      <Link to="/">
        <button
          style={{
            background: "#8b1d1d",
            color: "white",
            border: "none",
            borderRadius: "12px",
            padding: "10px 20px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Back to Home
        </button>
      </Link>
    </div>
  );
}

export default ViewProductPage;


