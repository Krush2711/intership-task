import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Home.css';

const Home = () => {
    const [featuredProperties, setFeaturedProperties] = useState([]);

    useEffect(() => {
        // Fetch featured properties
        const fetchProperties = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/properties');
                setFeaturedProperties(res.data.slice(0, 3)); // Display first 3 for now, ideally filter by featured
            } catch (err) {
                console.error(err);
            }
        };
        fetchProperties();
    }, []);

    return (
        <div className="home-page">
            <header className="hero">
                <div className="hero-content">
                    <h1>Find Your Dream Home</h1>
                    <p>Browse our extensive collection of properties for sale and rent.</p>
                    <div className="hero-buttons">
                        <Link to="/properties?type=Buy" className="btn">Buy</Link>
                        <Link to="/properties?type=Rent" className="btn">Rent</Link>
                        <Link to="/properties?type=Sell" className="btn btn-outline">Sell</Link>
                    </div>
                </div>
            </header>

            <section className="featured container">
                <h2>Featured Properties</h2>
                <div className="property-grid">
                    {featuredProperties.map(property => (
                        <div key={property._id} className="property-card">
                            <img src={property.images[0] || 'https://via.placeholder.com/300'} alt={property.title} />
                            <div className="card-content">
                                <h3>{property.title}</h3>
                                <p>{property.location}</p>
                                <p className="price">${property.price.toLocaleString()}</p>
                                <Link to={`/properties/${property._id}`} className="btn">View Details</Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="contact-cta container">
                <h2>Ready to move?</h2>
                <p>Contact us today to find your perfect property.</p>
                <Link to="/properties" className="btn">Browse All Properties</Link>
            </section>
        </div>
    );
};

export default Home;
