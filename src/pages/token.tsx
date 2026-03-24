import React, { useEffect } from "react";
import WalletCard from "../components/Molecules/walletCard";
import AddCircleIcon from '@mui/icons-material/AddCircle';
import InfoIcon from '@mui/icons-material/Info';
import { Button, Dialog, DialogContent, DialogTitle, Slide, SlideProps, } from "@mui/material";
import Withdrawal from "../components/Function/Withdrawal";
import Distribute from "../components/Function/Distribute";
// import Consolidate from "../components/Function/Consolidate";
import { updateNewData } from "../components/Utils/func";
import { dispatch, useSelector } from "../store";
import { addWalletCard } from "../store/reducers/userInfo";
import { setLoading } from "../store/reducers/loading";
import { WalletProps } from "../types/states";
import { mui_btn_back, mui_btn_hover, mui_btn_text } from "../components/Utils/const";

const Transition = React.forwardRef<HTMLDivElement, SlideProps>(function Transition(props, ref) {
    return <Slide direction="left" ref={ref} {...props} />;
});
const Token = () => {
    const wallets = useSelector((state) => state.userInfo.user.wallets)
    const userInfor = useSelector((state) => state.userInfo.user)
    const username = userInfor.username;

    const [addWallet, setAddWallet] = React.useState<boolean>(false);
    const [newWallets, setNewWallets] = React.useState<WalletProps[]>(wallets);

    useEffect(() => {
        console.log("wallets", wallets);
        setNewWallets(wallets)
    }, [wallets])

    const handleAddWOpen = () => {
        setAddWallet(true);
    };

    const handleAddWClose = () => {
        setAddWallet(false);
    };


    const handleAddWallet = async () => {
        setAddWallet(false);
        dispatch(setLoading(true));
        await dispatch(addWalletCard(username));
        await updateNewData(false);
        dispatch(setLoading(false));
    };

    return (
        <div className="w-full border border-border bg-secondary rounded-lg mt-1 px-3 py-4 xl:px-10 flex flex-col items-center h-full overflow-y-auto animate-fadeInRight">
            <div className="flex flex-col md:flex-row justify-between pt-4 gap-2 md:gap-0 w-full sm:w-[90%] md:w-full">
                <div className="flex flex-col items-start lg:items-center w-full text-textColor text-left lg:text-center gap-0">
                    <p className="text-2xl lg:text-3xl w-full md:w-[90%] lg:w-full">Deposit SOL to your bump wallet to begin</p>
                    <p className="text-md lg:text-xl w-full md:w-[90%] lg:w-full">You currently have {newWallets?.length} wallet/s out of a total of 4.</p>
                </div>
                <div className="text-textColor justify-between md:justify-center flex lg:flex-col gap-3 ">
                    <div className="flex flex-col gap-1 justify-center items-center">
                        <Button
                            sx={{
                                borderRadius: '0.375rem', display: 'flex', justifyContent: 'center', alignItems: 'center',
                                gap: '0.5rem', backgroundColor: mui_btn_back, color: mui_btn_text, 
                                fontWeight: '700', ":hover": { backgroundColor: mui_btn_hover }
                            }}
                            style={{
                                textTransform: 'none',
                                cursor: newWallets && newWallets?.length >= 4 ? 'not-allowed' : 'pointer', // Change cursor based on disabled state
                            }}
                            component="label"
                            role={undefined}
                            variant="contained"
                            color="secondary"
                            onClick={handleAddWOpen}
                            disabled={newWallets && newWallets?.length >= 4}
                            startIcon={<AddCircleIcon fontSize="medium" />}
                        >
                            <p className="text-lg text-nowrap">Add Wallet(Free) </p>
                        </Button>
                        <div className="flex justify-center gap-2 items-center">
                            <p className="flex gap-1 text-center text-nowrap">
                                {4 - (newWallets?.length || 0)}
                                &nbsp;wallets remaining
                            </p>
                            <InfoIcon fontSize="small" />
                        </div>
                    </div>

                    <div className="flex justify-between gap-3 items-center">
                        <Withdrawal />
                        <Distribute />
                    </div>

                </div>
            </div>
            <div className="flex flex-col items-center h-auto mt-2 w-full">
                {newWallets && newWallets.length > 0 ? (
                    <div className={`flex flex-wrap`}>
                        {newWallets.length % 2 === 0 ? (
                            <div className={`flex justify-center md:justify-between flex-wrap gap-4 w-full`}>
                                {newWallets.map((item, index) => (
                                    <div key={index} className={`w-full sm:w-[90%] md:w-[48%] lg:w-[49%]`}>
                                        <WalletCard username={username} counter={index} balance={item.balance as number} address={item.address} />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <>
                                {newWallets.length === 1 ? (
                                    <div className={`flex flex-wrap justify-center w-full`}>
                                        <div className={`w-full`}>
                                            <WalletCard username={username} counter={0} balance={newWallets[0].balance as number} address={newWallets[0].address} />
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className={`flex flex-wrap gap-4 justify-between w-full`}>
                                            {newWallets.slice(0, newWallets.length - 1).map((item, index) => (
                                                <div key={index} className={`w-full sm:w-[90%] md:w-[48%] lg:w-[49%]`}>
                                                    <WalletCard username={username} counter={index} balance={item.balance as number} address={item.address} />
                                                </div>
                                            ))}
                                        </div>
                                        <div className={`flex flex-wrap justify-center mt-4 w-full`}>
                                            <div className={`w-full sm:w-[90%] md:w-[48%] lg:w-[49%]`}>
                                                <WalletCard username={username} counter={newWallets.length - 1} balance={newWallets[newWallets.length - 1].balance as number} address={newWallets[newWallets.length - 1].address} />
                                            </div>
                                        </div>
                                    </>
                                )}
                            </>
                        )}
                    </div>
                ) : (
                    <p>No wallets available.</p>
                )}
                <div className="w-[90%] md:w-[95%] lg:w-full py-7 flex flex-col gap-4 text-textColor">
                    <div className="px-2 flex border rounded-md items-center bg-third gap-4 py-2 border-border">
                        <InfoIcon fontSize="small" color="primary" />
                        <div className="text-center w-full">Multi-wallets offers more visibility to your token! and they're completely free.</div>
                    </div>
                    <div className="px-2 flex border  rounded-md items-center bg-third gap-4 py-2 border-border">
                        <InfoIcon fontSize="small" color="primary" />
                        <div className="text-center w-full">Multi-wallets are optional, they act as "multi-bots" for running bumps. You can still use one wallet (W1) for running bumps.</div>
                    </div>
                </div>
            </div>
            <Dialog
                open={addWallet}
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
                    <p>Add Wallet</p>
                </DialogTitle>

                <DialogContent>
                    <div className='w-full flex flex-col gap-4'>
                        {/* <div className="px-2 flex border rounded-md items-center bg-cardBg gap-4 py-2 border-blue-600"> */}
                        Do you want to add new wallet ?
                        <div className=" flex justify-end gap-2">
                            <Button
                                style={{ textTransform: 'none' }}
                                component="label"
                                role={undefined}
                                color="secondary"
                                onClick={handleAddWClose}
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
                                onClick={handleAddWallet}
                            // disabled={wallet.length >= 4}
                            >
                                <p className="text-lg text-nowrap">Ok</p>
                            </Button>
                        </div>
                    </div>
                </DialogContent >
            </Dialog >
        </div>
    );
};

export default Token;