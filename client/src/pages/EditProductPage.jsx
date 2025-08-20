import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api";

function EditProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState(null);

  // โหลดข้อมูลสินค้าเดิม
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${productId}`);
        const data = res.data.data;

        setName(data.name);
        setImage(data.image);
        setPrice(data.price);
        setDescription(data.description);
      } catch (err) {
        setError("ไม่สามารถโหลดข้อมูลสินค้าได้");
      }
    };

    fetchProduct();
  }, [productId]);

  // ฟังก์ชัน Update
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/products/${productId}`, {
        name,
        image,
        price: Number(price),
        description,
      });
      navigate("/");
    } catch (err) {
      setError("ไม่สามารถอัปเดตสินค้าได้");
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        backgroundColor: "#e9fbf9",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ color: "#2a2a2a", marginBottom: "20px" }}>
        Edit Product Page
      </h1>

      <form
        onSubmit={handleUpdate}
        style={{
          background: "#f6d7b3",
          border: "3px solid #8b1d1d",
          borderRadius: "6px",
          padding: "30px",
          maxWidth: "700px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            marginBottom: "20px",
            fontWeight: "bold",
            color: "#2a2a2a",
          }}
        >
          Edit Product Form
        </h2>

        {error && <p style={{ color: "red" }}>❌ {error}</p>}

        {/* Name */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
          <label style={{ width: "120px", fontWeight: "bold" }}>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{
              flex: 1,
              padding: "12px",
              border: "2px solid #8b1d1d",
              borderRadius: "15px",
              fontSize: "16px",
            }}
          />
        </div>

        {/* Image */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
          <label style={{ width: "120px", fontWeight: "bold" }}>Image Url</label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
            style={{
              flex: 1,
              padding: "12px",
              border: "2px solid #8b1d1d",
              borderRadius: "15px",
              fontSize: "16px",
            }}
          />
        </div>

        {/* Price */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
          <label style={{ width: "120px", fontWeight: "bold" }}>Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            style={{
              flex: 1,
              padding: "12px",
              border: "2px solid #8b1d1d",
              borderRadius: "15px",
              fontSize: "16px",
            }}
          />
        </div>

        {/* Description */}
        <div style={{ display: "flex", alignItems: "flex-start", marginBottom: "20px" }}>
          <label
            style={{
              width: "120px",
              fontWeight: "bold",
              paddingTop: "8px",
            }}
          >
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
            required
            style={{
              flex: 1,
              padding: "12px",
              border: "2px solid #8b1d1d",
              borderRadius: "15px",
              fontSize: "16px",
            }}
          />
        </div>

        {/* Update button */}
        <div style={{ textAlign: "right" }}>
          <button
            type="submit"
            style={{
              background: "#8b1d1d",
              color: "white",
              border: "none",
              borderRadius: "20px",
              padding: "10px 24px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Update
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditProductPage;


