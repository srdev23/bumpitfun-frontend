// import { UserProfileProps } from ".";

export interface usersStateProps {
    error: string | null,
    users: UserProfileProps[],
}

export interface UserProfileProps {
    id?: number,
    username: string,
    wallets: WalletProps[]
    tokens?: TokenProps[],
    credits: number,
    verified: boolean
    isRemember: boolean,
}
export interface WalletProps {
    address: string
    balance?: number,
}

export interface TokenProps {
    ca: string
    name: string;
    symbol: string;
    description: string | undefined;
    image: string | undefined;
    decimal: number | undefined;
    supply: number | undefined;
    freezeAuth: boolean | undefined;
    mintAuth: boolean | undefined;
    replies: { username: string, user: string, text: string }[] | undefined;
}
export interface userStateProps {
    user: UserProfileProps,
    error: string | null,
    isLoggedIn: boolean,
}