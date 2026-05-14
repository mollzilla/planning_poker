import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useGetRoomQuery, useSubmitVoteMutation } from '../features/game/gameApi';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { setRoom } from '../features/game/gameSlice';
import Card from './Card';
import VoteButtons from './VoteButtons';

const Room: React.FC = () => {
    const { roomId } = useParams<{ roomId: string }>();
    const dispatch = useDispatch();
    const [showVotes, setShowVotes] = useState(false);
    const [submitVote] = useSubmitVoteMutation();
    
    const { data: room, isLoading } = useGetRoomQuery(roomId!, {
        pollingInterval: 1000,
    });

    useEffect(() => {
        if (room) {
            dispatch(setRoom(room));
        }
    }, [room, dispatch]);

    const handleVote = async (value: number) => {
        try {
            await submitVote({
                roomName: roomId!,
                vote: {
                    playerId: 'currentPlayerId', // TODO: Add player management
                    value
                }
            }).unwrap();
        } catch (error) {
            console.error('Failed to submit vote:', error);
        }
    };

    if (isLoading) {
        return <div>Loading room...</div>;
    }

    if (!room) {
        return <div>Room not found</div>;
    }

    return (
        <div className="room">
            <h1>{room.name}</h1>
            <div className="game-controls">
                <button onClick={() => setShowVotes(!showVotes)}>
                    {showVotes ? 'Hide Votes' : 'Reveal Votes'}
                </button>
            </div>

            <div className="players-grid">
                {room.players.map((player) => (
                    <div key={player.id} className="player-card">
                        <Card value={showVotes ? player.vote || '?' : '🎴'} />
                        <p className="player-name">{player.name}</p>
                        <p className="vote-status">
                            {player.vote ? 'Voted' : 'Not voted'}
                        </p>
                    </div>
                ))}
            </div>

            <div className="voting-area">
                <VoteButtons 
                    unit={room.unit} 
                    onVote={handleVote}
                />
            </div>
        </div>
    );
};

export default Room;