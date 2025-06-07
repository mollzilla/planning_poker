import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import CreateRoom from './components/CreateRoom';
import JoinRoom from './components/JoinRoom';
import Room from './components/Room';

const App: React.FC = () => {
    return (
        <Router>
            <div>
                <h1>Planning Poker</h1>
                <Switch>
                    <Route path="/create" component={CreateRoom} />
                    <Route path="/join" component={JoinRoom} />
                    <Route path="/room/:roomName" component={Room} />
                    <Route path="/" exact>
                        <h2>Welcome to Planning Poker</h2>
                        <p>Please choose to create or join a room.</p>
                    </Route>
                </Switch>
            </div>
        </Router>
    );
};

export default App;