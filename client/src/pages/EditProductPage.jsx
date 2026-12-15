import { useParams, useNavigate } from "react-router-dom";
import EditProductForm from "../components/EditProductForm";

function EditProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <h1>Edit Product Page</h1>
      <EditProductForm productId={productId} />
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default EditProductPage;