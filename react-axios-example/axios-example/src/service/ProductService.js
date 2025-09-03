import axios from "axios";

export const saveProduct = async (formData) => {
  try {
    const response = await axios.post(
      'http://localhost:8081/api/v1/saveProduct',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error saving product:", error);
    throw error;
  }
};

export const getProducts = async () => {
  try {
    const response = await axios.get('http://localhost:8081/api/v1/getProducts');
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const deleteProduct = async (id) => {
  try {
    const response = await axios.delete(`http://localhost:8081/api/v1/delete/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
};