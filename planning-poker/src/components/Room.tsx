import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import Card from './Card';

const Room: React.FC = () => {
    const { players, votes } = useSelector((state: RootState) => state.game);

    return (
        <div>
            <h1>Planning Poker</h1>
            <div>
                {players.map((player) => (
                    <div key={player.id}>
                        <Card value={votes[player.id]} />
                        <p>{player.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Room;