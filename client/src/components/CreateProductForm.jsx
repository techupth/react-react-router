import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
    description: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    try {
      // Validate form data
      if (!formData.name.trim() || !formData.image.trim() || !formData.price || !formData.description.trim()) {
        throw new Error("Please fill in all fields");
      }

      const response = await axios.post("http://localhost:4001/products", {
        name: formData.name.trim(),
        image: formData.image.trim(),
        price: Number(formData.price),
        description: formData.description.trim()
      });

      console.log("Product created successfully:", response.data);
      
      // Redirect to home page after successful creation
      navigate("/");
    } catch (error) {
      console.error("Error creating product:", error);
      setError(error.response?.data?.message || error.message || "Failed to create product. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
      
      {error && (
        <div className="error" style={{ marginBottom: "20px", padding: "10px", backgroundColor: "#ffebee", border: "1px solid #f44336", borderRadius: "5px" }}>
          {error}
        </div>
      )}

      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter product name here"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={isLoading}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Image URL
          <input
            id="image"
            name="image"
            type="url"
            placeholder="Enter image URL here (e.g., http://example.com/image.jpg)"
            value={formData.image}
            onChange={handleChange}
            required
            disabled={isLoading}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            min="0"
            step="0.01"
            placeholder="Enter price here"
            value={formData.price}
            onChange={handleChange}
            required
            disabled={isLoading}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            placeholder="Enter product description here"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            cols={30}
            required
            disabled={isLoading}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Creating Product..." : "Create Product"}
        </button>
      </div>
    </form>
  );
}

export default CreateProductForm;
