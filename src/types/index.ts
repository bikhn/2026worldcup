export interface Team {
    id: string;
    name: string;
    nameCn: string;
    flag: string;
    group: string;
    coach: string;
    ranking: number;
    players: Player[];
}

export interface Player {
    id: string;
    name: string;
    nameCn: string;
    position: string;
    positionCn: string;
    age: number;
    club: string;
    clubCn: string;
    number: number;
    image?: string;
}

export interface Match {
    id: string;
    date: string;
    time: string;
    homeTeam: string;
    awayTeam: string;
    homeScore?: number;
    awayScore?: number;
    venue: string;
    venueCn: string;
    city: string;
    cityCn: string;
    stage: 'group' | 'round48' | 'round32' | 'round16' | 'quarter' | 'semi' | 'third' | 'final';
    phase?: string;
}