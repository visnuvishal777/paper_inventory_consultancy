import React, { useState } from 'react';

function UserDashboard() {
  const [userProfile] = useState({
    name: 'Customer Name',
    email: 'customer@example.com',
    phone: '+91 XXXXX XXXXX',
    address: 'Your Address Here'
  });

  const [orders] = useState([
    {
      _id: '001',
      date: '2026-02-28',
      items: 'Tea Cups (2000 units)',
      total: '₹5,000',
      status: 'Delivered'
    },
    {
      _id: '002',
      date: '2026-03-02',
      items: 'Water Cups (1000 units)',
      total: '₹2,500',
      status: 'In Transit'
    }
  ]);

  return (
    <div className="dashboard-container">
      <h2>My Account</h2>
      
      <section className="user-section">
        <h3>Profile Information</h3>
        <div className="profile-info">
          <p><strong>Name:</strong> {userProfile.name}</p>
          <p><strong>Email:</strong> {userProfile.email}</p>
          <p><strong>Phone:</strong> {userProfile.phone}</p>
          <p><strong>Address:</strong> {userProfile.address}</p>
        </div>
      </section>

      <section className="user-section">
        <h3>Order History</h3>
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order._id}>
                <td>{order._id}</td>
                <td>{order.date}</td>
                <td>{order.items}</td>
                <td>{order.total}</td>
                <td className={`status-${order.status.toLowerCase().replace(' ', '-')}`}>{order.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default UserDashboard;