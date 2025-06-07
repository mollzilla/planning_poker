import React, { useState } from 'react';

const JoinRoom: React.FC = () => {
    const [roomName, setRoomName] = useState('');

    const handleJoinRoom = () => {
        // Logic to join the room goes here
        console.log(`Joining room: ${roomName}`);
    };

    return (
        <div>
            <h1>Join Room</h1>
            <input
                type="text"
                placeholder="Enter room name"
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
            />
            <button onClick={handleJoinRoom}>Join</button>
        </div>
    );
};

export default JoinRoom;