import React, { useState } from 'react';

const CreateRoom: React.FC = () => {
    const [roomName, setRoomName] = useState('');
    const [unit, setUnit] = useState<'tshirt' | 'fibonacci'>('tshirt');

    const handleCreateRoom = () => {
        // Logic to create a room goes here
        console.log(`Room created: ${roomName} with unit: ${unit}`);
    };

    return (
        <div>
            <h1>Planning Poker</h1>
            <input
                type="text"
                placeholder="Enter room name"
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
            />
            <select value={unit} onChange={(e) => setUnit(e.target.value as 'tshirt' | 'fibonacci')}>
                <option value="tshirt">T-Shirt Sizes</option>
                <option value="fibonacci">Fibonacci Numbers</option>
            </select>
            <button onClick={handleCreateRoom}>Create Room</button>
        </div>
    );
};

export default CreateRoom;