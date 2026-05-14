import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateRoomMutation } from '../features/game/gameApi';
import { DEFAULT_ROOM_NAME } from '../utils/constants';

const CreateRoom: React.FC = () => {
    const navigate = useNavigate();
    const [roomName, setRoomName] = useState(DEFAULT_ROOM_NAME);
    const [unit, setUnit] = useState<'tshirt' | 'fibonacci'>('tshirt');
    const [createRoom, { isLoading }] = useCreateRoomMutation();

    const handleCreateRoom = async () => {
        try {
            const newRoom = await createRoom({
                name: roomName,
                unit,
                players: [],
                votes: []
            }).unwrap();
            
            navigate(`/room/${newRoom.id}`);
        } catch (error) {
            console.error('Failed to create room:', error);
            alert('Failed to create room. Please try again.');
        }
    };

    return (
        <div className="create-room">
            <h1>Create Planning Poker Room</h1>
            <div className="form-group">
                <label htmlFor="roomName">Room Name</label>
                <input
                    id="roomName"
                    type="text"
                    placeholder="Enter room name"
                    value={roomName}
                    onChange={(e) => setRoomName(e.target.value)}
                />
            </div>
            <div className="form-group">
                <label htmlFor="unit">Voting System</label>
                <select 
                    id="unit"
                    value={unit} 
                    onChange={(e) => setUnit(e.target.value as 'tshirt' | 'fibonacci')}
                >
                    <option value="tshirt">T-Shirt Sizes</option>
                    <option value="fibonacci">Fibonacci Numbers</option>
                </select>
            </div>
            <button 
                onClick={handleCreateRoom}
                disabled={isLoading || !roomName.trim()}
            >
                {isLoading ? 'Creating...' : 'Create Room'}
            </button>
        </div>
    );
};

export default CreateRoom;