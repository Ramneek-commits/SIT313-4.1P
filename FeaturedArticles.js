import React from 'react';
import './FeaturedArticles.css';
import articleImg from '../assets/article.jpg';

const articles = [
    { id: 1, title: "React OR Vue", author: "Jane Doe", rating: 5 },
    { id: 2, title: "NodeJS Guide", author: "John Smith", rating: 5 },
    { id: 3, title: "React Hooks", author: "Alex Kim", rating: 5 }
];

function FeaturedArticles() {
    return (
        <div className="articles-section">
            <h2>Featured Articles</h2>
            <div className="articles-grid">
                {articles.map((article) => (
                    <div key={article.id} className="article-card">
                        <img src={articleImg} alt="Article" />
                        <h3>{article.title}</h3>
                        <p>⭐ {article.rating} — <strong>{article.author}</strong></p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default FeaturedArticles;
