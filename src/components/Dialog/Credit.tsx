import * as React from 'react';
import Button from '@mui/material/Button';
import { IconButton, Dialog, DialogContent, DialogTitle, Slide, SlideProps } from '@mui/material';
import { MessageCircle } from "lucide-react";
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import AddIcon from '@mui/icons-material/Add';
import CircularProgress from '@mui/material/CircularProgress';
import { useSelector } from "../../store";
import CreditOption from '../Molecules/CreditOption';
import { buyCreditData } from '../Utils/Interface';
import { updateNewData } from '../Utils/func';
import instance from "../../utils/axios";
import { _third, mui_btn_back, mui_btn_hover, mui_btn_icon, mui_btn_text } from '../Utils/const';

const Transition = React.forwardRef<HTMLDivElement, SlideProps>(function Transition(props, ref) {
    return <Slide direction="right" ref={ref} {...props} />;
});

export default function Credit() {
    const user = useSelector((state: any) => state.userInfo.user);
    const wallets = user.wallets;
    const creditOptions = [
        { amount: 6, price: 0.099, discount: null },
        { amount: 13, price: 0.149, discount: 25 },
        { amount: 21, price: 0.249, discount: 50 },
    ];
    const amountToIndexMap: { [key: number]: number } = {
        6: 1,
        13: 2,
        21: 3,
    };

    const username = user.username;
    const [creditValue, setCreditValue] = React.useState<number>(0);
    const [open, setOpen] = React.useState<boolean>(false);
    const [loading, setLoading] = React.useState(false);
    const [selected, setSelected] = React.useState<buyCreditData>({
        selectedAmount: 6,
        selectedPrice: 0.099,
    });
    const [creditData, setCreditData] = React.useState<any>({
        username: username,
        amount: amountToIndexMap[selected.selectedAmount] || 0,
    });
    const [creditError, setCreditError] = React.useState<string>('');
    const [isMainFeeWalletAvailable, setIsMainFeeWalletAvailable] = React.useState<boolean>(false);

    React.useEffect(() => {
        setCreditData({ username: username, amount: amountToIndexMap[selected.selectedAmount] || 0 })
    }, [username, selected])
    React.useEffect(() => {
        setCreditValue(user.credits);
    }, [user.credits])
    React.useEffect(() => {
        if (wallets.length > 0) {
            const mainfeewallet = wallets[0].balance;
            setIsMainFeeWalletAvailable(mainfeewallet > 0);
        }
    }, [wallets])

    const handleClickOpen = async () => {
        setOpen(true);
        await updateNewData(false);
    };

    const handleClose = () => {
        setOpen(false);
        setCreditError('');
    };

    const handleBuyCredit = async () => {
        setLoading(true);
        try {
            try {
                const response = await instance.post("/credits/add", creditData);
                if (response.status === 200) {
                    console.log("Credits", response.status);
                    await updateNewData(false)
                    handleClose();
                }
            } catch (error) {
                setCreditError("Buying credit failed. Please check your main fee wallet and try again!");
            }
        } catch (error) {
            console.error("Error distributing data:", error);
            setLoading(false);
        } finally {
            setLoading(false); // Set loading to false after the response is received
        }
    }

    const fixedModalStyles: React.CSSProperties = {
        position: 'fixed', // Change to fixed
        top: '100px', // Adjust vertical position
        transform: 'none', // Prevent centering
    };
    return (
        <div className='py-4'>
            <Button
                sx={{
                    borderRadius: '0.375rem', display: 'flex', justifyContent: 'center', alignItems: 'center',
                    gap: '0.5rem', backgroundColor: mui_btn_back, color: mui_btn_text, fontWeight: '700',
                    ":hover": { backgroundColor: mui_btn_hover }
                }}
                style={{ textTransform: 'none' }}
                size='large'
                className="w-full gap-12 text-nowrap" variant="contained"
                onClick={handleClickOpen}
                disabled={!isMainFeeWalletAvailable}>
                <div className="flex gap-2">
                    <MessageCircle />
                    <p>Comment Credits</p>
                </div>
                <div className="flex gap-2">
                    {creditValue} <AddIcon />
                </div>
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
                    style: fixedModalStyles
                }}
            >
                <div className='bg-secondary text-textColor rounded-sm px-1 py-2'>
                    <DialogTitle className='flex justify-between items-center gap-3'>
                        <p className='font-bold'>Buy Comment Credits</p>
                        <IconButton sx={{color: mui_btn_icon}} onClick={handleClose}>
                            <HighlightOffIcon />
                        </IconButton>
                    </DialogTitle>
                    <DialogContent>
                        <div className='max-w-full'>
                            <p className='font-medium'>Select the number of credits you want to buy:</p>
                            <div className='flex flex-col py-2 gap-4'>
                                <div className='flex flex-col gap-4'>
                                    {creditOptions.map((option) => (
                                        <CreditOption
                                            key={option.amount}
                                            amount={option.amount}
                                            price={option.price}
                                            discount={option.discount}
                                            selected={selected}
                                            setSelected={setSelected}
                                        />
                                    ))}
                                </div>
                                <div className='flex flex-col items-center w-full'>
                                    <Button
                                        sx={{
                                            borderRadius: '0.375rem', display: 'flex', justifyContent: 'center', alignItems: 'center',
                                            gap: '0.5rem', backgroundColor: mui_btn_back,
                                            color: mui_btn_text, fontWeight: '700',
                                            ":hover": { backgroundColor: mui_btn_hover }
                                        }}
                                        style={{ textTransform: 'none' }}
                                        className="w-full "
                                        color="success"
                                        component="label"
                                        role={undefined}
                                        variant="contained"
                                        onClick={handleBuyCredit}
                                    >
                                        {loading ? (
                                            <CircularProgress size={24} />
                                        ) : (
                                            <p className='text-lg'>Buy {selected.selectedAmount} Credit for {selected.selectedPrice} SOL</p>
                                        )}
                                    </Button>
                                    {creditError && <p className='text-red-500 text-sm'>{creditError}</p>}
                                </div>
                            </div>
                        </div>
                    </DialogContent>
                </div>

            </Dialog>
        </div>
    );
}