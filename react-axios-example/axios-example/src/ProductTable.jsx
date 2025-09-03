import React from "react";
import { deleteProduct } from "./service/ProductService";
import 'bootstrap/dist/css/bootstrap.min.css';

function ProductTable({ products, onProductDeleted, onRefresh }) {
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await deleteProduct(id);
      alert('Product deleted successfully');
      if (onProductDeleted) onProductDeleted();
    } catch (error) {
      alert('An error occurred while deleting the product: ' + error.message);
    }
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2>Product Inventory</h2>
            <button className="btn btn-primary" onClick={onRefresh}>
              <i className="fas fa-sync-alt"></i> Refresh
            </button>
          </div>
          {products.length === 0 ? (
            <div className="alert alert-info" role="alert">
              <h4 className="alert-heading">No Products Found</h4>
              <p>There are no products in the inventory. Add some products to get started.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Image</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>{product.id}</td>
                      <td>{product.name}</td>
                      <td>
                        <span className={`badge ${product.quantity > 0 ? 'bg-success' : 'bg-danger'}`}>
                          {product.quantity}
                        </span>
                      </td>
                      <td>${product.price?.toFixed(2) || '0.00'}</td>
                      <td>
                        <span className={`badge ${product.category === 'veg' ? 'bg-success' : 'bg-warning'}`}>
                          {product.category}
                        </span>
                      </td>
                      <td>
                        {product.image ? (
                          <img 
                            src={`http://localhost:8081/uploads/${product.image}`}
                            alt={product.name} 
                            className="img-thumbnail" 
                            style={{width: '50px', height: '50px', objectFit: 'cover'}}
                            onError={e => {
                              e.target.onerror = null;
                              e.target.src = '/default-image.png';
                            }}
                          />
                        ) : (
                          <span className="text-muted">No image</span>
                        )}
                      </td>
                      <td>
                        <button 
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(product.id)}
                          title="Delete Product"
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductTable;