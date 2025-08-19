import { useNavigate, useParams } from "react-router-dom";
import EditProductForm from "../components/EditProductForm";

function EditProductPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div>
      <h1>Edit Product Page</h1>
      <EditProductForm productId={id} />
      <button className="back-button" onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default EditProductPage;
