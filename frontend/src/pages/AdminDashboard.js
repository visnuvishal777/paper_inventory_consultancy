import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ 
    name: '', 
    description: '', 
    category: '', 
    sku: '', 
    price: '', 
    quantity: '', 
    reorderLevel: '10',
    unit: 'pieces',
    supplier: '',
    image: '' 
  });
  const [editingId, setEditingId] = useState(null);
  const [inventoryStats, setInventoryStats] = useState({});

  useEffect(() => {
    fetchProducts();
    fetchInventoryStats();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/products');
      setProducts(response.data);
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  };

  const fetchInventoryStats = async () => {
    try {
      const response = await axios.get('/api/inventory-status');
      setInventoryStats(response.data);
    } catch (err) {
      console.error('Error fetching inventory stats:', err);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        const response = await axios.put(`/api/products/${editingId}`, formData);
        setProducts(products.map(p => p._id === editingId ? response.data : p));
        setEditingId(null);
      } else {
        const response = await axios.post('/api/products', formData);
        setProducts([...products, response.data]);
      }
      setFormData({ 
        name: '', 
        description: '', 
        category: '', 
        sku: '', 
        price: '', 
        quantity: '', 
        reorderLevel: '10',
        unit: 'pieces',
        supplier: '',
        image: '' 
      });
      fetchInventoryStats();
    } catch (err) {
      console.error('Error saving product:', err);
      alert('Error: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleEdit = (product) => {
    setFormData(product);
    setEditingId(product._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`/api/products/${id}`);
        setProducts(products.filter(p => p._id !== id));
        fetchInventoryStats();
      } catch (err) {
        console.error('Error deleting product:', err);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ 
      name: '', 
      description: '', 
      category: '', 
      sku: '', 
      price: '', 
      quantity: '', 
      reorderLevel: '10',
      unit: 'pieces',
      supplier: '',
      image: '' 
    });
  };

  return (
    <div className="dashboard-container">
      <h2>Administrator Dashboard - Inventory Management</h2>
      
      <section className="stats-section">
        <h3>Inventory Overview</h3>
        <div className="stats-grid">
          <div className="stat-card">
            <h4>Total Products</h4>
            <p className="stat-value">{inventoryStats.totalProducts || 0}</p>
          </div>
          <div className="stat-card low-stock">
            <h4>Low Stock Items</h4>
            <p className="stat-value">{inventoryStats.lowStockItems || 0}</p>
          </div>
          <div className="stat-card">
            <h4>Inventory Value</h4>
            <p className="stat-value">₹{(inventoryStats.totalInventoryValue || 0).toFixed(2)}</p>
          </div>
        </div>
      </section>

      <section className="admin-section">
        <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>
        <form onSubmit={handleAddProduct} className="admin-form">
          <div className="form-row">
            <div className="form-group">
              <label>Product Name:</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>SKU:</label>
              <input type="text" name="sku" value={formData.sku} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Category:</label>
              <select name="category" value={formData.category} onChange={handleChange} required>
                <option value="">Select Category</option>
                <option value="Tea Cups">Tea Cups</option>
                <option value="Water Cups">Water Cups</option>
                <option value="Popcorn Cups">Popcorn Cups</option>
                <option value="Juice Cups">Juice Cups</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Supplier:</label>
              <input type="text" name="supplier" value={formData.supplier} onChange={handleChange} />
            </div>
          </div>
          <div className="form-group">
            <label>Description:</label>
            <textarea name="description" value={formData.description} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Price (₹):</label>
              <input type="number" name="price" step="0.01" value={formData.price} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Quantity:</label>
              <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Unit:</label>
              <select name="unit" value={formData.unit} onChange={handleChange}>
                <option value="pieces">Pieces</option>
                <option value="box">Box</option>
                <option value="pack">Pack</option>
              </select>
            </div>
            <div className="form-group">
              <label>Reorder Level:</label>
              <input type="number" name="reorderLevel" value={formData.reorderLevel} onChange={handleChange} />
            </div>
          </div>
          <div className="form-group">
            <label>Image URL:</label>
            <input type="text" name="image" value={formData.image} onChange={handleChange} />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn">{editingId ? 'Update Product' : 'Add Product'}</button>
            {editingId && <button type="button" className="btn btn-cancel" onClick={handleCancel}>Cancel</button>}
          </div>
        </form>
      </section>

      <section className="products-list-section">
        <h3>All Products</h3>
        <table className="products-table">
          <thead>
            <tr>
              <th>SKU</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Unit</th>
              <th>Reorder Level</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id} className={product.quantity <= product.reorderLevel ? 'low-stock-row' : ''}>
                <td>{product.sku}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>₹{product.price}</td>
                <td>{product.quantity}</td>
                <td>{product.unit}</td>
                <td>{product.reorderLevel}</td>
                <td>
                  <span className={product.quantity <= product.reorderLevel ? 'status-low' : 'status-ok'}>
                    {product.quantity <= product.reorderLevel ? 'Low Stock' : 'In Stock'}
                  </span>
                </td>
                <td>
                  <button className="btn-small" onClick={() => handleEdit(product)}>Edit</button>
                  <button className="btn-small btn-delete" onClick={() => handleDelete(product._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default AdminDashboard;