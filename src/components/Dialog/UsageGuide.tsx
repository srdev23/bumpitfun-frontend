import * as React from 'react';
import Button from "@mui/material/Button";
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { IconButton, Dialog, DialogContent, DialogTitle, Slide, SlideProps } from '@mui/material';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import Title from '../Text/Title';
import SubTitle from '../Text/SubTitle';
import Content from '../Text/Content';
import { mui_btn_back, mui_btn_hover, mui_btn_text } from '../Utils/const';

const Transition = React.forwardRef<HTMLDivElement, SlideProps>(function Transition(props, ref) {
    return <Slide direction="right" ref={ref} {...props} />;
});

export default function UsageGuide() {
    const [open, setOpen] = React.useState<boolean>(false);

    const handleClick = () => {
        setOpen(true);
    };
    const handleClose = () => {
        setOpen(false);
    };
    return (
        <div>
            <Button
                sx={{
                    borderRadius: '0.375rem', display: 'flex', justifyContent: 'center', alignItems: 'center',
                    gap: '0.5rem', backgroundColor: mui_btn_back, color: mui_btn_text, fontWeight: '700',
                    ":hover": { backgroundColor: mui_btn_hover }
                }}
                style={{ textTransform: 'none' }}
                component="label"
                role={undefined}
                variant="contained"
                size='large'
                className='w-full'
                startIcon={<AccountBalanceWalletIcon fontSize="small" />}
                onClick={handleClick}
            >
                Usage Guide
            </Button>
            <Dialog
                open={open}
                TransitionComponent={Transition}
                transitionDuration={500}

                keepMounted
                maxWidth="xl"
                onClose={handleClose}

                fullWidth={true}
                PaperProps={{
                    className: "w-full max-w-lg md:max-w-2xl lg:max-w-3xl transform-none",
                }}
            >
                <DialogTitle className='flex justify-between items-center gap-3'>
                    <p className='font-bold'>Usage Guide</p>
                    <IconButton onClick={handleClose} >
                        <HighlightOffIcon />
                    </IconButton>
                </DialogTitle>

                <DialogContent>
                    <Title value="What does it do?"></Title>
                    <Content value="Makes 0.02 buy/sells on Pump.fun coins to get you on the first page AND trending on Photon across all time spans."></Content>
                    <Title value="How it works:"></Title>
                    <div>
                        <Content value="1. Add funds to your wallet"></Content>
                        <Content value="2. Choose a token to bump, you will be charged 0.199 SOL per token you wish to bump. No other fee's will be charged for bumping this token other than the solana transaction fee's, you are welcome to bump this token for as long as you want, just ensure that you have enough Solana balance to cover your bumps."></Content>
                        <Content value="3. Click 'Start' to begin the bumps, allow up to 5 seconds for the bumps to start"></Content>
                        <Content value="4. Stop/start the bumps at any time using the 'Start' and 'Stop' buttons"></Content>
                    </div>
                    <Content value="Fees: 0.199 SOL per token"></Content>
                    <Content value="Bump cost: The bump cost varies depending on the solana network congestion"></Content>
                    <Title value="FAQ:"></Title>
                    <SubTitle value="What Fee's do you charge?"></SubTitle>
                    <Content value="- We charge a flat fee of 0.199 SOL per token, other than this you will need to pay the normal transaction fees for each bump."></Content>
                    <SubTitle value="How do I connect my wallet?"></SubTitle>
                    <Content value="- You don't! We will never ask you to connect your wallet. We are aware of other platforms which require you to connect your wallet and have heard reports of wallet draining - be safe out there!"></Content>
                    <SubTitle value="How do I know this is not a scam?"></SubTitle>
                    <Content value="- We are building an eco-system of bump, volume and market maker bots for the Solana blockchain and aim to become a well known brand. Scamming is not in our manifesto."></Content>
                </DialogContent>
            </Dialog>
        </div >
    );
}