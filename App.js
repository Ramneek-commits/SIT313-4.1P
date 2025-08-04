import React from 'react';
import './App.css';
import Navigation from './components/Navigation';
import Introduction from './components/Introduction';
import FeaturedArticles from './components/FeaturedArticles';
import Tutorials from './components/Tutorials';
import Footer from './components/Footer';
import EmailSubscription from './components/EmailSubscription';

function App() {
    return (
        <>
            <EmailSubscription />  {/* Top Bar */}
            <Navigation />
            <Introduction />
            <FeaturedArticles />
            <Tutorials />
            <Footer />
        </>
    );
}

export default App;
