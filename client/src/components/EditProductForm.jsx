import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditProductForm({ productId }) {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
    description: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();
  const actualProductId = productId || id;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(`http://localhost:4001/products/${actualProductId}`);
        const product = response.data.data;
        setFormData({
          name: product.name,
          image: product.image,
          price: product.price.toString(),
          description: product.description
        });
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching product:", error);
        setIsLoading(false);
      }
    };

    if (actualProductId) {
      fetchProduct();
    }
  }, [actualProductId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axios.put(`http://localhost:4001/products/${actualProductId}`, {
        ...formData,
        price: Number(formData.price)
      });
      navigate("/");
    } catch (error) {
      console.error("Error updating product:", error);
      setIsSubmitting(false);
    }
  };

  if (isLoading) return <h1>Loading...</h1>;

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Edit Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="https://picsum.photos/350/350?random=3"
            value={formData.image}
            onChange={handleChange}
            required
          />
        </label>
        <small style={{ marginLeft: "20px", color: "var(--muted-color-200)" }}>
          Example: https://picsum.photos/350/350?random=3
        </small>
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            placeholder="Enter description here"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            cols={30}
            required
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Updating..." : "Update"}
        </button>
      </div>
    </form>
  );
}

export default EditProductForm;
