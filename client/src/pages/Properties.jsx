import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useLocation } from 'react-router-dom';
import './Properties.css';

const Properties = () => {
    const [properties, setProperties] = useState([]);
    const [filters, setFilters] = useState({
        type: '',
        minPrice: '',
        maxPrice: '',
        location: ''
    });

    const location = useLocation();

    useEffect(() => {
        // Parse query params for initial filters
        const searchParams = new URLSearchParams(location.search);
        const type = searchParams.get('type') || '';
        setFilters(prev => ({ ...prev, type }));
    }, [location.search]);

    useEffect(() => {
        fetchProperties();
    }, [filters]); // Re-fetch when filters change (debouncing recommended for prod, but simple here)

    const fetchProperties = async () => {
        try {
            const params = {};
            if (filters.type) params.type = filters.type;
            if (filters.minPrice) params.minPrice = filters.minPrice;
            if (filters.maxPrice) params.maxPrice = filters.maxPrice;
            if (filters.location) params.location = filters.location;

            const res = await axios.get('http://localhost:5000/api/properties', { params });
            setProperties(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    return (
        <div className="properties-page container">
            <h2>All Properties</h2>

            <div className="filters">
                <select name="type" value={filters.type} onChange={handleChange}>
                    <option value="">All Types</option>
                    <option value="Buy">Buy</option>
                    <option value="Rent">Rent</option>
                    <option value="Sell">Sell</option>
                </select>
                <input
                    type="number"
                    name="minPrice"
                    placeholder="Min Price"
                    value={filters.minPrice}
                    onChange={handleChange}
                />
                <input
                    type="number"
                    name="maxPrice"
                    placeholder="Max Price"
                    value={filters.maxPrice}
                    onChange={handleChange}
                />
                <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={filters.location}
                    onChange={handleChange}
                />
                <button className="btn" onClick={fetchProperties}>Filter</button>
            </div>

            <div className="property-grid">
                {properties.length > 0 ? (
                    properties.map(property => (
                        <div key={property._id} className="property-card">
                            <img src={property.images[0] || 'https://via.placeholder.com/300'} alt={property.title} />
                            <div className="card-content">
                                <h3>{property.title}</h3>
                                <p>Type: {property.type}</p>
                                <p>Location: {property.location}</p>
                                <p className="price">${property.price.toLocaleString()}</p>
                                <Link to={`/properties/${property._id}`} className="btn">View Details</Link>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No properties found.</p>
                )}
            </div>
        </div>
    );
};

export default Properties;
