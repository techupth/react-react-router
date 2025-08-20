import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api"; // <-- ตรวจสอบว่ามีไฟล์ api.js อยู่แล้ว

function HomePage() {
const [products, setProducts] = useState([]);
const [error, setError] = useState(null);

useEffect(() => {
  fetch("http://localhost:4001/products")
    .then(res => res.json())
    .then(data => setProducts(data.data)) // ปรับตามโครงสร้างจริง
    .catch(err => setError(err.message));
}, []);

if (error) {
  return <p>เกิดข้อผิดพลาด: {error}</p>;
}
  

  const handleDelete = async (id) => {
    await api.delete(`/products/${id}`);
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div style={{ padding: "20px", backgroundColor: "#e9fbf9" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ color: "#6b1a1a" }}>Products</h1>
        <Link to="/product/create">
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
            Create Product
          </button>
        </Link>
      </div>

      <div style={{ marginTop: "20px" }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              background: "#f6d7b3",
              borderRadius: "12px",
              padding: "16px",
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              position: "relative",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "250px",
                height: "250px",
                borderRadius: "8px",
                marginRight: "16px",
                objectFit: "cover",
                background: "green",
              }}
            />
            <div style={{ flex: 1 }}>
              <h2>Product name: {product.name}</h2>
              <p>Product price: {product.price}</p>
              <p>Product description: {product.description}</p>

              <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                <Link to={`/product/view/${product.id}`}>
                  <button
                    style={{
                      background: "#8b1d1d",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      padding: "6px 14px",
                      cursor: "pointer",
                    }}
                  >
                    View
                  </button>
                </Link>

                <Link to={`/product/edit/${product.id}`}>
                  <button
                    style={{
                      background: "#8b1d1d",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      padding: "6px 14px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                </Link>
              </div>
            </div>

            <button
              onClick={() => handleDelete(product.id)}
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                background: "#8b1d1d",
                color: "white",
                border: "none",
                borderRadius: "50%",
                width: "30px",
                height: "30px",
                cursor: "pointer",
                fontSize: "16px",
              }}
            >
              X
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomePage;


