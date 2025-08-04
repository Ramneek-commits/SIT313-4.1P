import React from 'react';
import './Introduction.css';
import introBg from '../assets/intro-bg.jpg';

const Introduction = () => (
    <section
        className="intro"
        style={{ backgroundImage: `url(${introBg})` }}
    >
        <h2>Welcome to DEV@Deakin</h2>
        <p>Your go-to platform for coding resources and tutorials.</p>
    </section>
);

export default Introduction;
