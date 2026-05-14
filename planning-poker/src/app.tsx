import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import CreateRoom from './components/CreateRoom';
import JoinRoom from './components/JoinRoom';
import Room from './components/Room';

const App: React.FC = () => {
    return (
        <Router>
            <div className="app-container">
                <header>
                    <nav>
                        <Link to="/">Home</Link>
                        <Link to="/create">Create Room</Link>
                        <Link to="/join">Join Room</Link>
                    </nav>
                </header>
                <main>
                    <Routes>
                        <Route path="/create" element={<CreateRoom />} />
                        <Route path="/join" element={<JoinRoom />} />
                        <Route path="/room/:roomId" element={<Room />} />
                        <Route path="/" element={
                            <div className="welcome">
                                <h1>Welcome to Planning Poker</h1>
                                <p>Choose an option to get started:</p>
                                <div className="button-group">
                                    <Link to="/create" className="button">Create New Room</Link>
                                    <Link to="/join" className="button">Join Existing Room</Link>
                                </div>
                            </div>
                        } />
                    </Routes>
                </main>
            </div>
        </Router>
    );
};

export default App;