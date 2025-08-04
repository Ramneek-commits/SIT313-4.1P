import React, { useState } from 'react';
import { Container, Input, Button, Segment, Header } from 'semantic-ui-react';

const Footer = () => {
    const [email, setEmail] = useState('');

    const handleSubscribe = () => {
        if (email) {
            alert(`Welcome to DEV@Deakin, ${email}!`);
            setEmail('');
        } else {
            alert('Please enter a valid email address.');
        }
    };

    return (
        <Segment
            inverted
            vertical
            style={{
                padding: '4em 0em',
                backgroundColor: '#1b1c1d',
                textAlign: 'center',
            }}
        >
            <Container text>
                <Header as="h3" inverted>
                    Subscribe for Updates
                </Header>
                <p style={{ fontSize: '1.2em', color: '#ccc' }}>
                    Join the DEV@Deakin community and stay in the loop!
                </p>
                <Input
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ marginRight: '1em', width: '300px' }}
                />
                <Button color="blue" onClick={handleSubscribe}>
                    Subscribe
                </Button>
                <p style={{ marginTop: '2em', color: '#999' }}>
                    &copy; {new Date().getFullYear()} DEV@Deakin. All rights reserved.
                </p>
            </Container>
        </Segment>
    );
};

export default Footer;
