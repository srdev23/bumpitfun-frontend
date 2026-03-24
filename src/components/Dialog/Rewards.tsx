import * as React from 'react';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import { Dialog, DialogTitle, DialogContent, Button, Slide, SlideProps, IconButton } from '@mui/material';
import Slider from '@mui/material/Slider';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';
import { styled } from '@mui/material/styles';
import { useSelector } from "../../store";
import { _third, mui_btn_back, mui_btn_hover, mui_btn_icon, mui_btn_text } from '../Utils/const';

const Transition = React.forwardRef<HTMLDivElement, SlideProps>(function Transition(props, ref) {
    return <Slide direction="right" ref={ref} {...props} />;
});

const marks = [
    {
        value: 0,
        label: '0',
    },
    {
        value: 20,
        label: '20',
    },
    {
        value: 50,
        label: '50',
    },
    {
        value: 120,
        label: '120+',
    },
];

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
    height: 10,
    borderRadius: 5,
    [`&.${linearProgressClasses.colorPrimary}`]: {
        backgroundColor: theme.palette.grey[200],
        ...theme.applyStyles('dark', {
            backgroundColor: theme.palette.grey[800],
        }),
    },
    [`& .${linearProgressClasses.bar}`]: {
        borderRadius: 5,
        backgroundColor: '#1a90ff',
        ...theme.applyStyles('dark', {
            backgroundColor: '#308fe8',
        }),
    },
}));

export default function Rewards() {
    const tokenInfo = useSelector((state: any) => state.userInfo.user.tokens);
    const [open, setOpen] = React.useState<boolean>(false);
    const [currentTokenAmount, setCurrentTokenAmount] = React.useState(2);

    React.useEffect(() => {
        setCurrentTokenAmount(tokenInfo.length);
    }, [tokenInfo])

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };
    const fixedModalStyles: React.CSSProperties = {
        position: 'fixed', // Change to fixed
        top: '100px', // Adjust vertical position
        transform: 'none', // Prevent centering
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
                onClick={handleClickOpen}
                className='w-full'
                variant="contained"
                size='large'
                startIcon={<EmojiEventsIcon fontSize="small" />}
            >
                Loyalty Rewards
            </Button>

            <Dialog
                open={open}
                onClose={handleClose}

                TransitionComponent={Transition}
                transitionDuration={500}

                keepMounted
                maxWidth="md"
                fullWidth={true}
                PaperProps={{
                    style: fixedModalStyles,
                }}
            >
                <div className='bg-secondary text-textColor rounded-sm px-3 py-2'>
                    <DialogTitle className='flex justify-between items-center gap-3'>
                        <div className='flex items-center gap-3'>
                            <EmojiEventsIcon fontSize="small" />
                            <p className='font-bold'>Royalty Rewards</p>
                        </div>
                        <IconButton sx={{ color: mui_btn_icon }} onClick={handleClose} >
                            <HighlightOffIcon />
                        </IconButton>
                    </DialogTitle>
                    <DialogContent>
                        <div className='flex flex-col gap-5 w-full'>
                            <div className='max-w-full flex flex-col gap-4'>
                                Earn discounts by adding more tokens to your account!
                            </div>
                            <Slider
                                aria-label="Always visible"
                                defaultValue={currentTokenAmount}
                                step={1}
                                marks={marks}
                                valueLabelDisplay="auto"
                                max={120}
                                value={currentTokenAmount}
                            />
                            <span>Your Current Tier: 0</span>
                            <div className='flex items-center gap-4 w-full'>
                                <BorderLinearProgress sx={{
                                    
                                }} className='w-5/6' variant="determinate" value={currentTokenAmount * 5} />
                                <span>{currentTokenAmount}/20</span>
                            </div>
                            <span>Current Token Count: {currentTokenAmount}</span>
                            <div className='flex flex-col gap-4'>
                                <span>Current Price: 0.199 SOL per token (0.25% discount)</span>
                                <span>Next Tier (1): Add 18 more tokens for a 5.03% additional discount</span>
                            </div>
                        </div>
                    </DialogContent>
                </div>
            </Dialog>
        </div >
    );
}