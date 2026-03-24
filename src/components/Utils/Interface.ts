export interface Wallet {
    id: string;
    address: string;
    balance: number;
}

export interface withdrawData {
    username: string,
    fromAddresses: string[],
    toAddress: string
}

export interface distributeData {
    username: string,
    fromAddress: string,
    toAddresses: string[],
    amount: number
}

export interface buyCreditData {
    selectedAmount: number,
    selectedPrice: number,
}

export interface addTokenData {
    username: string,
    ca: string
}

export interface commentInputData {
    username: string,
    ca: string,
    comment: string,
    repeat: number,
    credits: number
}