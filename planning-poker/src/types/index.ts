export interface Player {
    id: string;
    name: string;
    vote?: number | null;
}

export interface Room {
    id: string;
    name: string;
    unit: 'tshirt' | 'fibonacci';
    players: Player[];
    votes: Vote[];
}

export interface Vote {
    playerId: string;
    value: number;
}