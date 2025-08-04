// src/components/SubscribeBar.js
import React, { useState } from 'react';
import './SubscribeBar.css';

const SubscribeBar = () => {
    const [email, setEmail] = useState('');

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email.trim() === '') {
            alert('Please enter a valid email.');
            return;
        }
        alert(`🎉 Welcome to our insider list, ${email}!`);
        setEmail('');
    };

    return (
        <form className="subscribe-bar" onSubmit={handleSubscribe}>
            <strong>SIGN UP FOR OUR DAILY INSIDER</strong>
            <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <button type="submit">Subscribe</button>
        </form>
    );
};

export default SubscribeBar;
