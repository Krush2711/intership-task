import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './PropertyDetails.css';

const PropertyDetails = () => {
    const { id } = useParams();
    const [property, setProperty] = useState(null);
    const [inquiry, setInquiry] = useState({
        name: '',
        email: '',
        phone: '',
        message: 'I am interested in this property.'
    });
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/properties/${id}`);
                setProperty(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchProperty();
    }, [id]);

    const handleChange = (e) => {
        setInquiry({ ...inquiry, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/inquiries', {
                ...inquiry,
                propertyId: id // Associate inquiry with this property
            });
            setSubmitted(true);
            setInquiry({ name: '', email: '', phone: '', message: '' });
        } catch (err) {
            console.error('Error submitting inquiry:', err);
            alert('Failed to send inquiry.');
        }
    };

    if (!property) return <div className="container">Loading...</div>;

    return (
        <div className="property-details container">
            <div className="details-content">
                <img src={property.images[0] || 'https://via.placeholder.com/800x500'} alt={property.title} className="main-image" />
                {/* Gallery could be expanded here */}

                <h1>{property.title}</h1>
                <p className="location">{property.location}</p>
                <p className="price">${property.price.toLocaleString()}</p>

                <div className="info-tags">
                    <span className="tag">{property.type}</span>
                    {property.featured && <span className="tag featured">Featured</span>}
                </div>

                <div className="description">
                    <h3>Description</h3>
                    <p>{property.description}</p>
                </div>
            </div>

            <div className="inquiry-sidebar">
                <h3>Contact Agent</h3>
                {submitted ? (
                    <div className="success-message">
                        <p>Thank you! Your inquiry has been sent.</p>
                        <button className="btn" onClick={() => setSubmitted(false)}>Send Another</button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Name</label>
                            <input type="text" name="name" value={inquiry.name} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" name="email" value={inquiry.email} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Phone</label>
                            <input type="tel" name="phone" value={inquiry.phone} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea name="message" rows="4" value={inquiry.message} onChange={handleChange} required></textarea>
                        </div>
                        <button type="submit" className="btn btn-block">Send Message</button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default PropertyDetails;
