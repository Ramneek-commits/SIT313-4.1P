import React from 'react';
import './Tutorials.css';
import tutorialImg from '../assets/tutorial.jpg';

const Tutorials = () => {
    const tutorials = [
        { title: 'Intro to HTML', img: tutorialImg },
        { title: 'Mastering Flexbox', img: tutorialImg },
        { title: 'Responsive Design', img: tutorialImg }
    ];

    return (
        <div className="tutorials">
            <h2>Top Tutorials</h2>
            <div className="tutorials-container">
                {tutorials.map((tutorial, index) => (
                    <div className="tutorial-card" key={index}>
                        <img src={tutorial.img} alt="Tutorial" />
                        <h3>{tutorial.title}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Tutorials;
