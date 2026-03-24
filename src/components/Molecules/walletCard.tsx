
import React, { useEffect } from "react";
import axios from "axios";
import { IconButton, Alert } from "@mui/material";
import CachedOutlinedIcon from '@mui/icons-material/CachedOutlined';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import DeleteIcon from '@mui/icons-material/Delete';
import { Button, Dialog, DialogContent, DialogTitle, Slide, SlideProps, } from "@mui/material";
import InfoIcon from '@mui/icons-material/Info';
import CopyButton from "./CopyButton";
import instance from "../../utils/axios";
import { fixedValue, updateNewData } from "../Utils/func";
import avatar from "../../assets/avatar.svg";
import { dispatch } from "../../store";
import { setLoading } from "../../store/reducers/loading";
import { _third, mui_btn_icon, mui_btn_icon_hover } from "../Utils/const";
// import { delWallet } from "../store/reducers/users";

interface WalletProps {
    username: string;
    counter: number;
    balance: number;
    address: string;
}
const Transition = React.forwardRef<HTMLDivElement, SlideProps>(function Transition(props, ref) {
    return <Slide direction="left" ref={ref} {...props} />;
});
const WalletCard: React.FC<WalletProps> = ({ username, counter, balance, address }) => {
    // const { showNotification } = useNotification();
    const [balancer, setBalancer] = React.useState(balance);
    const [delWallet, setDelWallet] = React.useState<boolean>(false);

    useEffect(() => {
        setBalancer(balance);
    }, [balance]);
    const handleDelWOpen = () => {
        setDelWallet(true);
    };

    const handleDelWClose = () => {
        setDelWallet(false);
    };
    const handleDelWallet = async (delWallet: string | null) => {
        try {
            handleDelWClose();
            dispatch(setLoading(true));
            const response = await instance.delete(`/wallet/delete`, {
                data: {
                    username: username,
                    wa: delWallet,
                },
            });
            console.log(response.data.message);
            await updateNewData(false);
            dispatch(setLoading(false));
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error(error.response?.data.message); // Handle error from server
            } else {
                console.error(error); // Handle other errors
            }
        }
    }

    const handleRefresh = async () => {
        console.log("Refresh");
        try {
            const response = await instance.get(`/wallet/refresh?address=${address}`);
            console.log(response.data.balance);
            setBalancer(response.data.balance);
        } catch (error) {
        }
    }

    return (
        <div className="bg-primary flex flex-col gap-4 h-full mt-2 border border-border rounded-xl text-textColor px-2 py-5 shadow-md">
            <div className="flex px-2 pt-2 justify-between">
                <div className="flex items-center gap-2">
                    {/* <p className="cursor-text text-nowrap">W{counter + 1}</p> */}
                    <div className="flex items-center gap-2 cursor-pointer border border-border p-1.5 rounded-md">
                        <AccountBalanceWalletIcon fontSize="small" />
                        <p className="cursor-text">bumpit{address.slice(0, 4)}</p>
                    </div>
                    <img src={avatar} alt="" width={20} height={20} />
                    <p className="cursor-text text-white">{fixedValue(balancer)}</p>
                    <div className="border border-border rounded-md  flex items-center justify-center hover:bg-gray-200 transition duration-200" onClick={() => handleRefresh()}>
                        <IconButton
                            sx={{
                                color: mui_btn_icon,
                                backgroundColor: _third,
                                borderRadius: '4px',
                                "&:hover": {
                                    backgroundColor: _third,
                                    color: mui_btn_icon_hover,
                                },
                            }}
                            aria-label="refresh"
                        >
                            <CachedOutlinedIcon fontSize="small" />
                        </IconButton>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {/* <div className="flex items-center gap-2 cursor-pointer border p-1.5  rounded-md">
                        <AccountBalanceWalletOutlinedIcon fontSize="small" />
                        <p className="cursor-text">bumpit2ukK</p>
                    </div> */}
                    {/* <div className="border cursor-pointer hover:bg-gray-300 p-1 rounded-md">
                        <Tooltip
                            arrow
                            slotProps={{
                                tooltip: {
                                    sx: {
                                        // bgcolor: '#f3f3f3', 
                                        // color: 'white',  
                                    },
                                },
                            }}
                            placement='top'
                            title={<div className="w-64 text-base indent-2 text-justify">
                                This will give you a brand new wallet and BumpIt username on PumpFun.
                                Any existing funds will be transferred from your old wallet to your new one.
                            </div>}
                        >
                            <RefreshOutlinedIcon fontSize="medium" />
                        </Tooltip>
                    </div> */}
                    <div className="border border-border bg-third rounded-md flex items-center justify-center hover:bg-gray-200 transition duration-200" onClick={() => { handleDelWOpen() }}>
                        {counter === 0 ? '' : (
                            <IconButton
                                sx={{
                                    color: mui_btn_icon,
                                    backgroundColor: _third,
                                    borderRadius: '4px',
                                    "&:hover": {
                                        backgroundColor: _third,
                                        color: mui_btn_icon_hover,
                                    },
                                }}
                                aria-label="refresh"
                            >
                                <DeleteIcon fontSize="small" />
                            </IconButton>
                        )}
                    </div>
                </div>
            </div>

            <div className="w-full rounded-md px-2 gap-1 flex flex-col pt-2">
                <p className="font-semibold">Public Key:</p>
                <div className="flex justify-between items-center gap-2">
                    <a className="break-all text-center text-white" href={`https://solscan.io/account/${address}`} target="_blank">{address}</a>
                    <CopyButton target={address}></CopyButton>
                </div>
                {counter == 0 &&
                    <div className="w-full">
                        <Alert sx={{ backgroundColor: _third }} >
                            <p className="text-textColor">Main fee wallet</p>
                        </Alert>
                    </div>
                }
            </div>
            <Dialog
                open={delWallet}
                TransitionComponent={Transition}
                transitionDuration={500}
                keepMounted
                // maxWidth="md"
                className="w-full"
                PaperProps={{
                    className: "w-full max-w-lg md:max-w-2xl lg:max-w-3xl transform-none",
                }}
            >
                <DialogTitle className='flex items-center gap-3'>
                    <InfoIcon fontSize="medium" color="warning" />
                    <p>Delete Wallet</p>
                </DialogTitle>

                <DialogContent>
                    <div className='w-full flex flex-col gap-4'>
                        {/* <div className="px-2 flex border rounded-md items-center bg-cardBg gap-4 py-2 border-blue-600"> */}
                        Do you want to delete this wallet ?
                        <div className=" flex justify-end gap-2">
                            <Button
                                style={{ textTransform: 'none' }}
                                component="label"
                                role={undefined}
                                color="secondary"
                                onClick={handleDelWClose}
                            // onClick={onAddBtnClick}
                            // disabled={wallet.length >= 4}
                            >
                                <p className="text-lg text-nowrap">Cancel</p>
                            </Button>
                            <Button
                                style={{ textTransform: 'none' }}
                                component="label"
                                role={undefined}
                                variant="contained"
                                color="success"
                                onClick={() => handleDelWallet(address)}
                            // disabled={wallet.length >= 4}
                            >
                                <p className="text-lg text-nowrap">Ok</p>
                            </Button>
                        </div>
                    </div>
                </DialogContent >
            </Dialog >
        </div>
    )
}

export default WalletCard