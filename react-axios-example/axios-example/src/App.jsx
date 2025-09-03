import React, { useState, useCallback } from "react";
import ProductForm from "./ProductForm";
import ProductTable from "./ProductTable";
import { getProducts } from "./service/ProductService";

function App() {
  const [products, setProducts] = useState([]);

  // Fetch products only when needed
  const fetchProducts = useCallback(async () => {
    const result = await getProducts();
    setProducts(result);
  }, []);

  // Fetch once on mount
  React.useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Callback for ProductForm to trigger a refresh
  const handleProductSaved = useCallback(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Callback for ProductTable to trigger a refresh after delete
  const handleProductDeleted = useCallback(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="App">
      <div className="container-fluid">
        <header className="bg-primary text-white py-3 mb-4">
          <div className="container">
            <h1 className="h3 mb-0">Product Management System</h1>
          </div>
        </header>
        <main>
          <ProductForm onProductSaved={handleProductSaved} />
          <ProductTable
            products={products}
            onProductDeleted={handleProductDeleted}
            onRefresh={fetchProducts}
          />
        </main>
      </div>
    </div>
  );
}

export default App;