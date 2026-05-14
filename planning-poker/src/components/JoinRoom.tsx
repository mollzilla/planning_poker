import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetRoomQuery } from '../features/game/gameApi';

const JoinRoom: React.FC = () => {
    const navigate = useNavigate();
    const [roomId, setRoomId] = useState('');
    const { data: room, isLoading, error } = useGetRoomQuery(roomId, { skip: !roomId });

    const handleJoinRoom = () => {
        if (roomId && room) {
            navigate(`/room/${roomId}`);
        }
    };

    return (
        <div className="join-room">
            <h1>Join Planning Poker Room</h1>
            <div className="form-group">
                <label htmlFor="roomId">Room ID</label>
                <input
                    id="roomId"
                    type="text"
                    placeholder="Enter room ID"
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value)}
                />
            </div>
            <button 
                onClick={handleJoinRoom}
                disabled={isLoading || !roomId || !room}
            >
                {isLoading ? 'Checking...' : 'Join Room'}
            </button>
            {error && (
                <p className="error">Room not found. Please check the ID and try again.</p>
            )}
        </div>
    );
};

export default JoinRoom;