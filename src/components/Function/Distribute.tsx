import * as React from 'react';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import { Theme, useTheme } from '@mui/material/styles';
import CircularProgress from '@mui/material/CircularProgress';
import { Box, Chip, Button, IconButton, Dialog, DialogContent, DialogTitle, Slide, SlideProps, MenuItem, TextField } from "@mui/material";
import Select, { SelectChangeEvent } from '@mui/material/Select';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import PaymentIcon from '@mui/icons-material/Payment';
import { useSelector } from "../../store";
import ValidateError from '../Molecules/error';
import instance from '../../utils/axios';
import { distributeData, Wallet } from '../Utils/Interface';
import { sliceFunc, updateNewData } from '../Utils/func';
import { bump_minValue, bump_step, mui_btn_back, mui_btn_hover, mui_btn_text } from '../Utils/const';

import avatar from '../../assets/avatar.svg';

const Transition = React.forwardRef<HTMLDivElement, SlideProps>(function Transition(props, ref) {
    return <Slide direction="right" ref={ref} {...props} />;
});
export default function Distribute() {
    const username = useSelector((state: any) => state.userInfo.user.username);

    const wallets: Wallet[] = useSelector((state: any) => state.userInfo.user.wallets) || [];
    const isWalletsLoaded = !!wallets && wallets.length > 0;

    const theme = useTheme();

    const [distri, setDistri] = React.useState<boolean>(false);
    const [selectedWallet, setSelectedWallet] = React.useState<string[]>([]);
    const [loading, setLoading] = React.useState(false);

    const [MenuProps] = React.useState();
    const [fromWalletType, setFromWalletType] = React.useState<string[]>([]);
    const [toWalletType, setToWalletType] = React.useState<string[]>([]);
    const [distributeAmount, setDistributeAmount] = React.useState<number>(0.0);

    const [distributeData, setDistributeData] = React.useState<distributeData>({
        username: username,
        fromAddress: '',
        toAddresses: [],
        amount: 0,
    });

    const [errors, setErrors] = React.useState({
        fromWalletType: '',
        amount: '',
        toWalletType: '',
    });

    React.useEffect(() => {
        setDistributeData({
            ...distributeData,
            username: username,
            fromAddress: fromWalletType[0],
            toAddresses: toWalletType,
            amount: distributeAmount,
        });
    }, [username, fromWalletType, toWalletType, distributeAmount]);

    // Function to get styles for selected items
    function getStyles(id: string, walletType: readonly string[], theme: Theme) {
        return {
            fontWeight:
                walletType.indexOf(id) === -1
                    ? theme.typography.fontWeightRegular
                    : theme.typography.fontWeightMedium,
        };
    }

    const handleDelete = (chipToDelete: any) => {
        console.log(chipToDelete);
        setToWalletType((chips) => chips.filter((chip) => chip !== chipToDelete));
    };

    // Handle wallet type selection change
    const handleFromChange = (event: SelectChangeEvent<typeof fromWalletType>) => {
        const {
            target: { value },
        } = event;
        setFromWalletType(
            // On autofill we get a stringified value.
            typeof value === 'string' ? value.split(',') : value,
        );
        setDistributeData({ ...distributeData, fromAddress: fromWalletType[0] })
        setSelectedWallet(fromWalletType);
    };
    const handleToChange = (event: SelectChangeEvent<typeof toWalletType>) => {
        const {
            target: { value },
        } = event;
        setToWalletType(
            // On autofill we get a stringified value.
            typeof value === 'string' ? value.split(',') : value,
        );
        setDistributeData({ ...distributeData, toAddresses: toWalletType })
    };

    const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = Number(event.target.value);
        setDistributeAmount(value);
        setDistributeData({ ...distributeData, amount: value });
    };

    const validateInputs = () => {
        let valid = true;
        const newErrors = {
            fromWalletType: '',
            amount: '',
            toWalletType: '',
        };

        if (fromWalletType.length === 0) {
            newErrors.fromWalletType = 'Select the source wallet please!';
            valid = false;
        }

        console.log("distributeAmount", distributeAmount);
        if (distributeAmount === 0) {
            newErrors.amount = 'Enter the amount please!';
            valid = false;
        }
        if (distributeAmount < bump_minValue) {
            newErrors.amount = `Distribute amount must be greater than or equal to ${bump_minValue}`;
            valid = false;
        }

        if (toWalletType.length === 0) {
            newErrors.toWalletType = 'Select the destination wallet(s) please!';
            valid = false;
        }

        setErrors(newErrors);
        return valid;
    };

    const handleDistribute = async () => {
        if (validateInputs()) {
            setLoading(true);
            console.info("distributeData:", distributeData);
            try {
                const response = await instance.post("/wallet/distribute", distributeData);
                if (response.status === 200) {
                    await updateNewData(false)
                    handleDClose();
                    setDistributeData({
                        ...distributeData,
                        fromAddress: '',
                        amount: 0,
                        toAddresses: []
                    })
                    setDistributeAmount(0)
                }
            } catch (error) {
                console.error("Error distributing data:", error);
                setLoading(false);
            } finally {
                setLoading(false); // Set loading to false after the response is received
            }
        } else {
            console.log('Validation failed.');
        }
    }

    const handleDClickOpen = async () => {
        setDistri(true);
        await updateNewData(false);
    };

    const handleDClose = () => {
        setDistri(false);
        setFromWalletType([]);
        setToWalletType([]);
        setDistributeAmount(0);
        setErrors({ fromWalletType: '', amount: '', toWalletType: '' })
    };

    const fixedModalStyles: React.CSSProperties = {
        position: 'fixed', // Change to fixed
        top: '100px', // Adjust vertical position
        transform: 'none', // Prevent centering
    };

    if (!isWalletsLoaded) {
        return <div></div>; // Display a loading message
    }

    return (
        <div>
            <div className="justify-center flex flex-col cursor-pointer items-center" onClick={handleDClickOpen}>
                <div className="border items-center rounded-full p-3">
                    <PaymentIcon fontSize="medium" />
                </div>
                <span className='font-semibold text-white'>Distribute</span>
            </div>
            {/* Distribute */}
            <Dialog
                open={distri}
                fullWidth={true}
                TransitionComponent={Transition}
                transitionDuration={500}
                keepMounted
                maxWidth="sm"
                onClose={handleDClose}
                PaperProps={{
                    style: fixedModalStyles,
                }}
            >
                <div className='bg-secondary text-textColor rounded-sm px-3 py-2'>
                    <DialogTitle className='flex justify-between items-center gap-3'>
                        <p className='font-semibold'>Distribute</p>
                        <IconButton onClick={handleDClose}>
                            <HighlightOffIcon />
                        </IconButton>
                    </DialogTitle>

                    <DialogContent>
                        <div className='max-w-full flex flex-col gap-2'>
                            {/* <div className="px-2 flex border rounded-md items-center bg-cardBg gap-4 py-2 border-blue-600"> */}
                            <div className="flex justify-between text-lg">
                                <div className="flex gap-2 text-lg items-center">
                                    <p>WithDraw</p>
                                    <img src={avatar} alt="" width={20} height={20} />
                                    <p className="text-orange-400">SOL</p>
                                </div>
                            </div>
                            <span className='text-lg'>From</span>
                            <div className="flex flex-col w-full">
                                <Select
                                    labelId="demo-multiple-chip-label"
                                    id="demo-multiple-chip"
                                    displayEmpty={true}
                                    value={fromWalletType}
                                    onChange={handleFromChange}
                                    className="w-full"
                                    MenuProps={MenuProps}
                                    size='small'
                                    sx={{ border: 'none', '& .MuiSelect-select': { border: 'none' } }}
                                >
                                    {wallets.map((wallet) => (
                                        <MenuItem
                                            key={wallet.address}
                                            style={getStyles(wallet.id, fromWalletType, theme)}
                                            value={wallet.address}
                                            disabled={wallet.balance === 0 ? true : false}
                                        >
                                            <div className="justify-between w-full flex">
                                                <div className='flex items-center gap-1'>
                                                    <AccountBalanceWalletIcon />
                                                    <p className="text-end">{sliceFunc(wallet.address)}</p>
                                                </div>
                                                <p className="text-start">{wallet.balance}</p>
                                            </div>
                                        </MenuItem>
                                    ))}
                                </Select>
                                {errors.fromWalletType && <ValidateError error={errors.fromWalletType}></ValidateError>}
                            </div>
                            <span className='text-lg'>The fee will be charged from source wallet.</span>
                            <span className='text-lg'>Amount</span>
                            <div className='flex flex-col w-full'>
                                <div className="flex w-full justify-between rounded-md border border-border">
                                    <TextField className='w-full' id="outlined-number" type="number" size='small' slotProps={{ inputLabel: { shrink: true, } }} InputProps={{
                                        inputProps: {
                                            max: wallets.find(wallet => wallet.address === selectedWallet[0])?.balance,
                                            min: bump_minValue,
                                            step: bump_step,
                                        }
                                    }} onChange={handleAmountChange} value={distributeAmount} disabled={fromWalletType.length === 0} />
                                    <div className="flex items-center px-3">
                                        Sol
                                    </div>

                                </div>
                                {/* <TextField id="outlined-number" type="number" slotProps={{ inputLabel: { shrink: true, },}}/>
                            <div className="border-r-2 text-center p-4">
                                %
                            </div> */}
                                {errors.amount && <ValidateError error={errors.amount}></ValidateError>}
                            </div>
                            <span className='text-lg'>To</span>
                            <div className='flex flex-col w-full'>
                                <Select
                                    labelId="demo-multiple-chip-label"
                                    id="demo-multiple-chip"
                                    multiple
                                    displayEmpty={true}
                                    value={toWalletType}
                                    size='small'
                                    onChange={handleToChange}
                                    className="w-full"
                                    renderValue={(selected) => {
                                        if (selected.length === 0) {
                                            return <span>Select a wallet type</span>; // Placeholder text when no selection is made
                                        }
                                        return (
                                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                                {selected.map((value, index) => (
                                                    <Chip
                                                        key={index}
                                                        label={
                                                            <div className="flex items-center gap-2 text-md justify-between">
                                                                <AccountBalanceWalletIcon />
                                                                <span>{sliceFunc(value)}</span>
                                                                <span>{wallets.find(wallet => wallet.address === value)?.balance}</span>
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
                                    sx={{ border: 'none', '& .MuiSelect-select': { border: 'none' } }}
                                >
                                    {wallets
                                        .filter(wallet => wallet.address !== fromWalletType[0])
                                        .map(wallet => (
                                            <MenuItem
                                                key={wallet.address}
                                                style={getStyles(wallet.id, toWalletType, theme)}
                                                value={wallet.address}
                                            >
                                                <div className="justify-between w-full flex">
                                                    <div className='flex items-center gap-1'>
                                                        <AccountBalanceWalletIcon />
                                                        <p className="text-end">
                                                            {sliceFunc(wallet.address)}
                                                        </p>
                                                    </div>
                                                    <p className="text-start">{wallet.balance}</p>
                                                </div>
                                            </MenuItem>
                                        ))}
                                </Select>
                                {errors.toWalletType && <ValidateError error={errors.toWalletType}></ValidateError>}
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
                                onClick={() => handleDistribute()}
                            >
                                {loading ? (
                                    <CircularProgress size={24} />
                                ) : (
                                    <p className='text-lg'>Distribute</p>
                                )}
                            </Button>
                        </div>
                    </DialogContent >
                </div>
            </Dialog >
        </div >
    );
}