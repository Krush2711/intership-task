import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('properties');
    const [properties, setProperties] = useState([]);
    const [leads, setLeads] = useState([]);
    const [newProperty, setNewProperty] = useState({
        title: '',
        type: 'Buy',
        price: '',
        location: '',
        description: '',
        images: '' // Split by comma
    });

    useEffect(() => {
        if (!localStorage.getItem('isAdmin')) {
            navigate('/admin');
        } else {
            fetchProperties();
            fetchLeads();
        }
    }, [navigate]);

    const fetchProperties = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/properties');
            setProperties(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchLeads = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/inquiries');
            setLeads(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteProperty = async (id) => {
        if (window.confirm('Are you sure you want to delete this property?')) {
            try {
                await axios.delete(`http://localhost:5000/api/properties/${id}`);
                fetchProperties();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const handleCreateProperty = async (e) => {
        e.preventDefault();
        try {
            const propertyData = {
                ...newProperty,
                price: Number(newProperty.price),
                images: newProperty.images.split(',').map(url => url.trim())
            };
            await axios.post('http://localhost:5000/api/properties', propertyData);
            setNewProperty({ title: '', type: 'Buy', price: '', location: '', description: '', images: '' });
            fetchProperties();
            alert('Property added successfully');
        } catch (err) {
            console.error(err);
            alert('Failed to add property');
        }
    };

    const handleChange = (e) => {
        setNewProperty({ ...newProperty, [e.target.name]: e.target.value });
    };

    return (
        <div className="admin-dashboard container">
            <h1>Admin Dashboard</h1>
            <div className="admin-tabs">
                <button className={activeTab === 'properties' ? 'active' : ''} onClick={() => setActiveTab('properties')}>Properties</button>
                <button className={activeTab === 'leads' ? 'active' : ''} onClick={() => setActiveTab('leads')}>Leads</button>
                <button onClick={() => { localStorage.removeItem('isAdmin'); navigate('/admin'); }}>Logout</button>
            </div>

            {activeTab === 'properties' && (
                <div className="properties-manager">
                    <div className="add-property-form">
                        <h3>Add New Property</h3>
                        <form onSubmit={handleCreateProperty}>
                            <div className="form-group">
                                <input type="text" name="title" placeholder="Title" value={newProperty.title} onChange={handleChange} required />
                            </div>
                            <div className="form-group row">
                                <select name="type" value={newProperty.type} onChange={handleChange}>
                                    <option value="Buy">Buy</option>
                                    <option value="Rent">Rent</option>
                                    <option value="Sell">Sell</option>
                                </select>
                                <input type="number" name="price" placeholder="Price" value={newProperty.price} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <input type="text" name="location" placeholder="Location" value={newProperty.location} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <input type="text" name="images" placeholder="Image URLs (comma separated)" value={newProperty.images} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <textarea name="description" placeholder="Description" rows="3" value={newProperty.description} onChange={handleChange} required></textarea>
                            </div>
                            <button type="submit" className="btn">Add Property</button>
                        </form>
                    </div>

                    <div className="property-list">
                        <h3>Existing Properties</h3>
                        <table>
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Price</th>
                                    <th>Location</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {properties.map(p => (
                                    <tr key={p._id}>
                                        <td>{p.title}</td>
                                        <td>${p.price.toLocaleString()}</td>
                                        <td>{p.location}</td>
                                        <td>
                                            <button className="btn-small danger" onClick={() => handleDeleteProperty(p._id)}>Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'leads' && (
                <div className="leads-list">
                    <h3>Customer Inquiries</h3>
                    {leads.length > 0 ? (
                        leads.map(lead => (
                            <div key={lead._id} className="lead-card">
                                <h4>{lead.name} <small>({lead.email})</small></h4>
                                <p><strong>Property:</strong> {lead.propertyId ? lead.propertyId.title : 'General Inquiry'}</p>
                                <p><strong>Message:</strong> {lead.message}</p>
                                <p className="date">{new Date(lead.createdAt).toLocaleString()}</p>
                            </div>
                        ))
                    ) : <p>No leads found.</p>}
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
