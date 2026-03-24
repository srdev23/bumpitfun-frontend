import * as React from 'react';
import {
    Box, Chip, Button, IconButton, Dialog, DialogContent, DialogTitle, Slide, SlideProps, MenuItem, Select, SelectChangeEvent,
} from "@mui/material";
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CurrencyExchangeRoundedIcon from '@mui/icons-material/CurrencyExchangeRounded';
import { Theme, useTheme } from '@mui/material/styles';
import CircularProgress from '@mui/material/CircularProgress';
import ValidateError from '../Molecules/error';
import { useSelector } from "../../store";
import { Wallet, withdrawData } from '../Utils/Interface';
import { isSPL_CA, sliceFunc, updateNewData } from '../Utils/func';
import instance from '../../utils/axios';
import { mui_btn_back, mui_btn_hover, mui_btn_text } from '../Utils/const';

// Constants for dropdown menu styles
const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
    PaperProps: {
        style: {
            maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
            width: 130,
        },
    },
};
// Function to get styles for selected items
function getStyles(name: string, personName: readonly string[], theme: Theme) {
    return {
        fontWeight:
            personName.indexOf(name) === -1
                ? theme.typography.fontWeightRegular
                : theme.typography.fontWeightMedium,
    };
}

// Transition component for the dialog
const Transition = React.forwardRef<HTMLDivElement, SlideProps>(function Transition(props, ref) {
    return <Slide direction="left" ref={ref} {...props} />;
});

// Define the component
export default function Withdrawal() {
    const wallets: Wallet[] = useSelector((state: any) => state.userInfo.user.wallets) || [];
    const username = useSelector((state: any) => state.userInfo.user.username);
    const theme = useTheme();
    const [walletType, setWalletType] = React.useState<string[]>([]);
    const [withdraw, setWithdraw] = React.useState<boolean>(false);
    const [withdrawData, setWithdrawData] = React.useState<withdrawData>({
        username: username,
        fromAddresses: [],
        toAddress: ''
    });
    const [loading, setLoading] = React.useState(false);

    React.useEffect(() => {
        setWithdrawData({ ...withdrawData, username: username })
    }, [username]);
    React.useEffect(() => {
        setWithdrawData({ ...withdrawData, fromAddresses: walletType })
    }, [walletType])

    // Handle wallet type selection change
    const handleChange = (event: SelectChangeEvent<typeof walletType>) => {
        const {
            target: { value },
        } = event;
        setWalletType(
            // On autofill we get a stringified value.
            typeof value === 'string' ? value.split(',') : value,
        );
    };

    const handleDelete = (chipToDelete: any) => {
        console.log(chipToDelete);
        setWalletType((chips) => chips.filter((chip) => chip !== chipToDelete));
    };


    const handleWClickOpen = async () => {
        setWithdraw(true);
        await updateNewData(false);
    };

    const handleWClose = () => {
        setWithdraw(false);
        setWalletType([]);
        setWithdrawData({ ...withdrawData, fromAddresses: [], toAddress: '' });
        setErrors({ walletType: '', toAddress: '' });
    };

    const handleToAddressChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setWithdrawData({ ...withdrawData, toAddress: event.target.value });
        if (!isSPL_CA(event.target.value)) {
            setErrors({ ...errors, toAddress: 'Invalid wallet address!' });
        }
    };

    const [errors, setErrors] = React.useState({
        walletType: '',
        toAddress: '',
    });
    const validateInputs = () => {
        let valid = true;
        const newErrors = { walletType: '', toAddress: '' };

        if (walletType.length === 0) {
            newErrors.walletType = 'Select the source wallet(s) please!';
            valid = false;
        }

        if (!isSPL_CA(withdrawData.toAddress)) {
            newErrors.toAddress = 'Enter the destination wallet address please!';
            valid = false;
        }
        withdrawData.fromAddresses.map((wallet) => {
            console.log("wallet", wallet)
            if (wallet === withdrawData.toAddress) {
                newErrors.toAddress = 'The destination wallet address cannot be the same as the source wallet address.';
                valid = false;
            }
        })

        setErrors(newErrors);
        return valid;
    };

    const handleWithdraw = async () => {
        if (validateInputs()) {
            setLoading(true);
            console.info(withdrawData);
            try {
                const response = await instance.post("/wallet/withdraw", withdrawData);
                if (response.status === 200) {
                    await updateNewData(false);
                    setWithdrawData({
                        ...withdrawData,
                        fromAddresses: [],
                        toAddress: ''
                    })
                    handleWClose();
                }
            } catch (error) {
                console.error("Error withdraw data:", error);
                setLoading(false);
            } finally {
                setLoading(false); // Set loading to false after the response is received
            }

        } else {
            console.log('Validation failed.');
        }
    };

    // Styles for the fixed modal
    const fixedModalStyles: React.CSSProperties = {
        position: 'fixed',
        top: '100px',
        transform: 'none',
    };
    return (
        <div>
            <div className="justify-center flex flex-col cursor-pointer items-center" onClick={handleWClickOpen}>
                <div className="border items-center rounded-full p-3">
                    <CurrencyExchangeRoundedIcon fontSize="medium" />
                </div>
                <span className='font-semibold text-white'>Withdraw</span>
            </div>
            {/* Withdrawal Dialog */}
            <Dialog
                open={withdraw}
                fullWidth={true}
                TransitionComponent={Transition}
                transitionDuration={500}
                keepMounted
                maxWidth="sm"
                onClose={handleWClose}
                PaperProps={{
                    style: fixedModalStyles,
                }}
            >
                <div className='bg-secondary text-textColor rounded-sm px-x py-2'>
                    <DialogTitle className='flex justify-between items-center gap-3'>
                        <p className='font-semibold'>Withdraw Funds</p>
                        <IconButton onClick={handleWClose}>
                            <HighlightOffIcon />
                        </IconButton>
                    </DialogTitle>

                    <DialogContent>
                        <div className='max-w-full flex flex-col gap-4'>
                            <span className='text-lg'>From</span>
                            <div className='max-w-full flex flex-col'>
                                <Select
                                    labelId="demo-multiple-chip-label"
                                    id="demo-multiple-chip"
                                    multiple
                                    displayEmpty={true}
                                    defaultValue={[]}
                                    size='small'
                                    value={walletType}
                                    onChange={handleChange}
                                    renderValue={(selected) => {
                                        if (selected.length === 0) {
                                            return <span>Select source wallet(s)</span>;
                                        }
                                        return (
                                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                                {selected.map((value) => (
                                                    <Chip
                                                        key={value}
                                                        label={
                                                            <div className="flex items-center text-md justify-between">
                                                                <AccountBalanceWalletIcon />
                                                                <span className="ml-2 ">{sliceFunc(value)}</span>
                                                                <span className="ml-2">{wallets.find(wallet => wallet.address === value)?.balance}</span>
                                                            </div>
                                                        }
                                                        variant="outlined"
                                                        onDelete={() => handleDelete(value)}
                                                        onMouseDown={(event) => {
                                                            event.stopPropagation();
                                                        }}
                                                    />
                                                ))}
                                            </Box>
                                        );
                                    }}
                                    MenuProps={MenuProps}
                                >
                                    {wallets.map((item) => (
                                        <MenuItem
                                            key={item.address}
                                            style={getStyles(item.id, walletType, theme)}
                                            value={item.address}
                                            disabled={item.balance === 0 ? true : false}
                                        >
                                            <div className="justify-between w-full flex">
                                                <div className='flex items-center gap-1'>
                                                    <AccountBalanceWalletIcon />
                                                    <p className="text-start">{sliceFunc(item.address)}</p>
                                                </div>
                                                <p className="text-end">{item.balance}</p>
                                            </div>
                                        </MenuItem>
                                    ))}
                                </Select>
                                {errors.walletType && <ValidateError error={errors.walletType}></ValidateError>}
                            </div>
                            <div className='flex flex-col gap-4'>
                                <span className='text-lg'>Submit your withdrawal request below. All requests are processed immediately. 100% of your balance will be withdrawn to your specified wallet minus the Solana transaction fee.</span>
                                <div className='w-full'>
                                    <input type="text"
                                        onChange={handleToAddressChange} value={withdrawData.toAddress}
                                        className='bg-input w-full rounded-md py-2 border border-border px-4 hover:border-input_hover' placeholder='Enter your Solana Wallet address' />
                                    {errors.toAddress && <ValidateError error={errors.toAddress}></ValidateError>}
                                </div>
                                <span className='text-lg'>
                                    Check your withdrawal address carefully, the BumpIt team are not responsible for you entering the wrong address.
                                </span>
                            </div>
                        </div>
                        <div className='pt-6 pb-2'>
                            <Button
                                sx={{
                                    borderRadius: '0.375rem', display: 'flex', justifyContent: 'center', alignItems: 'center',
                                    gap: '0.5rem', backgroundColor: mui_btn_back, color: mui_btn_text,
                                    fontWeight: '700', ":hover": { backgroundColor: mui_btn_hover }
                                }}
                                style={{ textTransform: 'none' }}
                                color="success"
                                className="w-full"
                                component="label"
                                role={undefined}
                                variant="contained"
                                onClick={handleWithdraw}
                            >
                                {loading ? (
                                    <CircularProgress size={24} />
                                ) : (
                                    <p className='text-lg'>Submit Withdrawal</p>
                                )}
                            </Button>
                        </div>
                    </DialogContent>
                </div>
            </Dialog>
        </div>
    );
}