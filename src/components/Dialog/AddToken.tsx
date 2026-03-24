import * as React from 'react';
import axios from 'axios';
import Button from '@mui/material/Button';
import { IconButton, Dialog, DialogContent, DialogTitle, Slide, SlideProps } from '@mui/material';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import InfoIcon from '@mui/icons-material/Info';
import AddIcon from '@mui/icons-material/Add';
import CircularProgress from '@mui/material/CircularProgress';
import { useSelector } from "../../store";
import { addTokenData } from '../Utils/Interface';
import { isSPL_CA, updateNewData } from '../Utils/func';
import instance from "../../utils/axios";
import { mui_btn_back, mui_btn_hover, mui_btn_icon, mui_btn_text } from '../Utils/const';

const Transition = React.forwardRef<HTMLDivElement, SlideProps>(function Transition(props, ref) {
    return <Slide direction="right" ref={ref} {...props} />;
});

export default function AddToken() {
    const user = useSelector((state: any) => state.userInfo.user);
    const wallets = user.wallets;
    const username = user.username;
    const [open, setOpen] = React.useState<boolean>(false);
    // const [selected, setSelected] = React.useState < string > ();
    const [tokenData, setTokenData] = React.useState<addTokenData>({
        username: '',
        ca: '',
    });
    const [error, setError] = React.useState<string>('');
    const [valid, setValid] = React.useState<boolean>(false);
    const [loading, setLoading] = React.useState(false);
    const [isMainFeeWalletAvailable, setIsMainFeeWalletAvailable] = React.useState<boolean>(false);


    React.useEffect(() => {
        setTokenData({
            ...tokenData,
            username: username,
        });
    }, [username]);

    React.useEffect(() => {
        if (wallets.length > 0) {
            const mainfeewallet = wallets[0].balance;
            setIsMainFeeWalletAvailable(mainfeewallet > 0);
        }
    }, [wallets])

    const handleCAChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setTokenData({
            ...tokenData,
            ca: event.target.value,
        });
        if (!isSPL_CA(event.target.value)) {
            setError('Invalid CA address');
            setValid(false);
        } else {
            setValid(true);
        }
    };

    const handleAddToken = async () => {
        if (valid) {
            setLoading(true);
            try {
                const response = await instance.post("/token/add", tokenData);
                if (response.status === 201) {
                    console.log("Add token", response.status);
                    await updateNewData(false)
                    setTokenData({
                        ...tokenData,
                        ca: '',
                    });
                    handleClose();
                }
            } catch (error) {
                if (axios.isAxiosError(error)) {
                    setError(error.response?.data.message);
                    setLoading(false);
                }
            } finally {
                setLoading(false); // Set loading to false after the response is received
            }
        }
    }

    const handleClickOpen = async () => {
        setOpen(true);
        await updateNewData(false)
    };

    const handleClose = () => {
        setOpen(false);
        setTokenData({
            ...tokenData,
            ca: '',
        });
        setError('');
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
                    gap: '0.5rem', backgroundColor: mui_btn_back, color: mui_btn_text,
                    fontWeight: '700', ":hover": { backgroundColor: mui_btn_hover }
                }}
                style={{ textTransform: 'none' }}
                onClick={handleClickOpen}
                component="label"
                className='w-full'
                role={undefined}
                variant="contained"
                size='large'
                disabled={!isMainFeeWalletAvailable}
                startIcon={<AddIcon fontSize="small" />}
            >
                Add Token (0.19 SOL)
            </Button>

            <Dialog
                open={open}
                TransitionComponent={Transition}
                transitionDuration={500}

                keepMounted
                maxWidth="md"
                onClose={handleClose}

                fullWidth={true}
                PaperProps={{
                    style: fixedModalStyles,
                }}
            >
                <div className='bg-secondary text-textColor rounded-sm px-1 py-2'>
                    <DialogTitle className='flex justify-between items-center gap-3'>
                        <p className='font-bold'>Add Token</p>
                        <IconButton sx={{ color: mui_btn_icon }} onClick={handleClose} >
                            <HighlightOffIcon />
                        </IconButton>
                    </DialogTitle>

                    <DialogContent>
                        <div className='max-w-full flex flex-col gap-4'>
                            <div>
                                <input type="text" className='bg-input border border-border rounded-md hover:border-input_hover w-full px-2 py-2' placeholder='Enter Token Address or pump link' value={tokenData.ca} onChange={handleCAChange} />
                                {error && <p className='text-red-500 text-sm'>{error}</p>}
                            </div>
                            <div className="px-2 flex rounded-md items-center bg-third gap-4 py-2">
                                <InfoIcon fontSize="small" color="primary" />
                                <p className="text-left">
                                    Note: 0.199 SOL is only used for adding a token.
                                </p>
                            </div>
                            <div className="px-2 flex rounded-md items-center bg-third gap-4 py-2">
                                <InfoIcon fontSize="small" color="warning" />
                                <p className="text-left">
                                    Main fee wallet will be used for one-time service fee
                                </p>
                            </div>
                            <div className="px-2 flex rounded-md items-center bg-third gap-4 py-2">
                                <InfoIcon fontSize="small" color="warning" />
                                <p className="text-left">
                                    You cannot add the same token twice on the same account.
                                </p>
                            </div>
                        </div>

                        <div className='text-right pt-4'>
                            <Button
                                sx={{
                                    borderRadius: '0.375rem', display: 'flex', justifyContent: 'center', alignItems: 'center',
                                    gap: '0.5rem', backgroundColor: mui_btn_back, color: mui_btn_text,
                                    fontWeight: '700', ":hover": { backgroundColor: mui_btn_hover }
                                }}
                                style={{ textTransform: 'none' }}
                                color="success"
                                component="label"
                                role={undefined}
                                variant="contained"
                                onClick={handleAddToken}
                            >
                                {loading ? (
                                    <CircularProgress size={24} />
                                ) : (
                                    <p className='text-lg'>Add</p>
                                )}
                            </Button>
                        </div>
                    </DialogContent>
                </div>
            </Dialog>
        </div >
    );
}