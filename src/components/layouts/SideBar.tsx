import * as React from 'react';
import Button from "@mui/material/Button";
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import TelegramIcon from '@mui/icons-material/Telegram';
import TwitterIcon from '@mui/icons-material/Twitter';

import Credit from "../Dialog/Credit";
import Rewards from "../Dialog/Rewards";
import AddToken from "../Dialog/AddToken";
import UsageGuide from "../Dialog/UsageGuide";
import Token from "../Molecules/Token";
import { useNavigate } from "react-router-dom";
import { useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useSelector } from "../../store";

import { TokenProps } from '../../types/states';
import { updateNewData } from '../Utils/func';
import { mui_btn_back, mui_btn_hover, mui_btn_text } from '../Utils/const';

interface SideBarProps {
    toggleSidebar: () => void;
    isSidebarVisible: boolean;
}
const SideBar: React.FC<SideBarProps> = ({ toggleSidebar, isSidebarVisible }) => {
    const tokenInfo = useSelector((state: any) => state.userInfo.user.tokens);
    const [currentToken, setCurrentToken] = React.useState<TokenProps[]>([]);
    const [isVisible, setIsVisible] = React.useState(isSidebarVisible);

    const navigate = useNavigate();
    const theme = useTheme();
    const isLargeScreen = useMediaQuery(theme.breakpoints.up('lg')); // Check if screen size is large or above

    React.useEffect(() => {
        setCurrentToken(tokenInfo);
    }, [tokenInfo])

    React.useEffect(() => {
        console.log(isSidebarVisible);
        if (isSidebarVisible) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    }, [isSidebarVisible]);

    return (
        <div className={`text-textColor z-50 h-full border border-border bg-secondary px-10 mt-1 py-6 rounded-lg mr-1 flex ${isVisible ? 'animate-fadeInLeft' : 'animate-fadeOutLeft'}
            ${isLargeScreen ? 'static' : 'fixed'} flex-col`
        }>
            <Credit />
            <div className="flex flex-col gap-4">
                <p className="text-center text-2xl">Bump History</p>
                <AddToken />
                <Rewards />
            </div>

            <div className="max-h-96 mt-4 border-2 border-border rounded-xl overflow-y-auto min-h-[150px]">
                {currentToken.map((token: TokenProps, index: number) => (
                    <Token key={index} ca={token.ca} name={token.name || ''} symbol={token.symbol || ''} image={token.image} toggle={toggleSidebar} />
                ))}
                <div className='h-[49px]'></div>
            </div>

            <div className="flex flex-col py-4 gap-4 w-full">
                <Button
                    sx={{ borderRadius: '0.375rem', display: 'flex', justifyContent: 'center', alignItems: 'center', 
                        gap: '0.5rem', backgroundColor: mui_btn_back, color: mui_btn_text, 
                        fontWeight: '700', ":hover": { backgroundColor: mui_btn_hover } }}
                    onClick={ async () => {
                        navigate('/token');
                        if (!isLargeScreen) {
                            toggleSidebar();
                        }
                        await updateNewData(true);
                    }}
                    style={{ textTransform: 'none' }}
                    className="w-full"
                    component="label"
                    role={undefined}
                    variant="contained"
                    size='large'
                    startIcon={<AccountBalanceWalletIcon fontSize="small" />}
                >
                    Wallet Manager
                </Button>
                <UsageGuide></UsageGuide>
                <div className="flex gap-2">
                    <Button
                        sx={{ borderRadius: '0.375rem', display: 'flex', justifyContent: 'center', 
                            alignItems: 'center', gap: '0.5rem', backgroundColor: mui_btn_back, 
                            color: mui_btn_text, fontWeight: '700',
                            ":hover": { backgroundColor: mui_btn_hover }
                         }}
                        style={{ textTransform: 'none' }}
                        className="w-full"
                        component="label"
                        role={undefined}
                        variant="contained"
                        size='large'
                        startIcon={<TelegramIcon fontSize="small" />}
                    >
                        Telegram
                    </Button>
                    <Button
                        sx={{ borderRadius: '0.375rem', display: 'flex', justifyContent: 'center', 
                            alignItems: 'center', gap: '0.5rem', backgroundColor: mui_btn_back, 
                            color: mui_btn_text, fontWeight: '700', 
                            ":hover": { backgroundColor: mui_btn_hover } }}
                        style={{ textTransform: 'none' }}
                        className="w-full"
                        component="label"
                        role={undefined}
                        variant="contained"
                        size='large'
                        startIcon={<TwitterIcon fontSize="small" />}
                    >
                        Twitter/X
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default SideBar;