export type Guest = {
    kind: 'guest';
    id: null;
};

export type Client = {
    kind: 'client';
    id: number;
    planType: null;

};

export type Consultant = {
    kind: 'consultant';
    id: number;
};