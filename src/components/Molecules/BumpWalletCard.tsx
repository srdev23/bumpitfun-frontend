
import React, { useEffect } from "react";
import { IconButton, Alert } from "@mui/material";
import CachedOutlinedIcon from '@mui/icons-material/CachedOutlined';
import Button from '@mui/material/Button';

import Checkbox from '@mui/material/Checkbox';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import LinearProgress from '@mui/material/LinearProgress';
import Box from '@mui/material/Box';

import CopyButton from "./CopyButton";

import instance from "../../utils/axios";

import avatar from "../../assets/avatar.svg";
import { fixedValue, updateNewData } from "../Utils/func";
import { bump, bump_minValue, bump_step } from "../Utils/const";
import { _third, mui_btn_icon, mui_btn_icon_hover } from "../Utils/const";
// import { delWallet } from "../store/reducers/users";

interface WalletProps {
    ca?: string;
    username: string;
    balance: number;
    address: string;
}

interface WalletStatus {
    isRandom: boolean;
    buyandsellAmount: number;
    speed: number;
    minValue: number;
    maxValue: number;
}
const BumpWalletCard: React.FC<WalletProps> = ({ ca, username, balance, address }) => {
    const [balancer, setBalancer] = React.useState(balance);
    // 1, 2, 3, 4
    // Slow, Default, Fast, Insane
    const [walletStatus, setWalletStatus] = React.useState<WalletStatus>({
        isRandom: false,
        buyandsellAmount: bump_minValue,
        speed: 2,
        minValue: bump_minValue,
        maxValue: balance,
    });
    const [startDisable, setStartDisable] = React.useState(false);
    const [stopDisable, setStopDisable] = React.useState(true);
    const [randomDisable, setRandomDisable] = React.useState(false);
    const [isLoading, setIsLoading] = React.useState(false);
    const [bumpData, setBumpData] = React.useState({
        username: username,
        ca: ca,
        address: address,
        amount: bump_minValue,
        random: walletStatus.isRandom,
        speed: walletStatus.speed,
        min: walletStatus.minValue,
        max: walletStatus.maxValue,
    });

    useEffect(() => {
        setBumpData({
            ...bumpData,
            amount: walletStatus.buyandsellAmount,
            random: walletStatus.isRandom,
            speed: walletStatus.speed,
        });
    }, [walletStatus])

    useEffect(() => {
        setBalancer(balance);
    }, [balance])

    useEffect(() => {
        if (balancer <= 0) {
            setStartDisable(true);
            setRandomDisable(true);
        }
    }, [balancer])
    const handleRefresh = async () => {
        console.log("Refresh");
        try {
            const response = await instance.get(`/wallet/refresh?address=${address}`);
            setBalancer(response.data.balance);
        } catch (error) {

        }
    }

    const handleSpeedChange = (event: any) => {
        setWalletStatus({ ...walletStatus, speed: Number(event.target.value) });
    };

    const handleBuyAndSellChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setWalletStatus({ ...walletStatus, buyandsellAmount: Number(event.target.value) });
    };

    const handleMinBuyAndSellChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const minValue = Number(event.target.value);
        setWalletStatus(prevStatus => {
            const maxValue = prevStatus.maxValue < minValue ? minValue : prevStatus.maxValue;
            return { ...prevStatus, minValue, maxValue };
        });
    };

    const handleMaxBuyAndSellChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const maxValue = Number(event.target.value);
        setWalletStatus(prevStatus => {
            const minValue = prevStatus.minValue > maxValue ? maxValue : prevStatus.minValue;
            return { ...prevStatus, maxValue, minValue };
        });
    };

    const handleStart = async () => {
        console.log("Start");
        setStartDisable(true);
        setStopDisable(false);
        setIsLoading(true);
        console.log(bumpData);
        try {
            const response = await instance.post(`/bump/start`, bumpData);
            if (response.status === 201) {
                console.log("Bump started successfully");
            } else {
                console.log("Bump failed");
            }
        } catch (error) {
            setStartDisable(false);
            setStopDisable(true);
        }
    }

    const handleStop = async () => {
        console.log("Stop");
        setStartDisable(false);
        setStopDisable(true);
        setIsLoading(false);
        try {
            const response = await instance.post(`/bump/stop`, bumpData);
            if (response.status === 200) {
                console.log("Bump stopped successfully");
            } else {
                console.log("Bump failed");
            }

        } catch (error) {
            setStartDisable(true);
            setStopDisable(false);
        } finally {
            await updateNewData(true);
        }
    }

    return (
        <div className="flex flex-col gap-4 mt-4 border border-border bg-primary rounded-xl shadow-md text-textColor">
            <div className="w-full flex flex-col">
                <div className="w-full flex flex-col gap-2 px-3 pt-3">
                    <div className="sm:flex">
                        <div className="flex items-center gap-2 justify-between w-full">
                            <div className="flex items-center gap-2 cursor-pointer border border-border p-1.5 rounded-md">
                                <AccountBalanceWalletIcon fontSize="small" />
                                <p className="cursor-text">bumpit{address.slice(0, 4)}</p>
                            </div>
                            <div className="flex items-center gap-2 w-full">
                                <img src={avatar} alt="" width={20} height={20} />
                                <p className="cursor-text text-white">{fixedValue(balancer)}</p>
                            </div>
                            <div className="flex items-center justify-center transition duration-200">
                                <IconButton
                                    sx={{
                                        color: mui_btn_icon,
                                        borderRadius: '4px',
                                        "&:hover": {
                                            backgroundColor: _third,
                                            color: mui_btn_icon_hover,
                                        },
                                    }}
                                    aria-label="refresh"
                                    onClick={() => handleRefresh()}
                                >
                                    <CachedOutlinedIcon fontSize="small" />
                                </IconButton>
                                <CopyButton target={address}></CopyButton>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center justify-between">
                            <h2 className="font-semibold">Buy/Sell Amount</h2>
                            <div className="flex items-center">
                                <Checkbox color="success" value={walletStatus.isRandom} onChange={() => setWalletStatus({ ...walletStatus, isRandom: !walletStatus.isRandom })}
                                    disabled={randomDisable ? true : false} />
                                <span>Enable Random Bumps</span>
                            </div>
                        </div>
                        {walletStatus.isRandom ? (
                            <div className="flex w-full">
                                <div className="flex items-center border border-border rounded-l w-full">
                                    <div className="bg-secondary p-2">Min</div>
                                    <input
                                        className="bg-input px-[1px] py-[7px] border-l border-r border-border hover:border-input_hover hover:border text-center w-full"
                                        min={bump_minValue}
                                        max={balance}
                                        type="number"
                                        step={bump_step}
                                        value={walletStatus.minValue}
                                        onChange={handleMinBuyAndSellChange}
                                    />
                                </div>
                                <div className="flex items-center border border-border rounded-r w-full">
                                    <div className="bg-secondary p-2">Max</div>
                                    <input
                                        className="bg-input px-[1px] py-[7px] border-l border-r border-border hover:border-input_hover hover:border text-center w-full"
                                        min={bump_minValue}
                                        max={balance}
                                        type="number"
                                        step={bump_step}
                                        value={walletStatus.maxValue}
                                        onChange={handleMaxBuyAndSellChange}
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="border border-border hover:border-input_hover">
                                <input
                                    className="bg-input px-[1px] py-[7px] text-center w-full"
                                    min={bump_minValue}
                                    max={balance}
                                    type="number"
                                    step={bump_step}
                                    value={walletStatus.buyandsellAmount}
                                    onChange={handleBuyAndSellChange}
                                />
                            </div>
                        )}
                    </div>
                    <div>
                        <div className="flex items-center justify-between">
                            <h2 className="font-semibold">Speed</h2>
                        </div>
                        <div className="mt-2 w-full">
                            <FormControl className="w-full" size="small">
                                <Select
                                    className="text-center"
                                    labelId="demo-select-small-label"
                                    id="demo-select-small"
                                    value={walletStatus.speed}
                                    onChange={handleSpeedChange}
                                >
                                    <MenuItem value="1">Slow</MenuItem>
                                    <MenuItem value="2">Default</MenuItem>
                                    <MenuItem value="3">Fast</MenuItem>
                                    <MenuItem value="4">Insane</MenuItem>
                                </Select>
                            </FormControl>
                        </div>
                    </div>
                    <div className="w-full">
                        <Alert severity="warning" className="flex items-center">
                            {walletStatus.isRandom ? (
                                <p>You need {walletStatus.maxValue + bump} SOL to start bumps because your max bump size is {walletStatus.maxValue}.</p>
                            ) : (
                                <p>You need {bump + walletStatus.buyandsellAmount} SOL to start bumps with {walletStatus.buyandsellAmount} (SOL) amount.</p>
                            )}
                        </Alert>
                    </div>
                </div>
                {isLoading && (<Box sx={{ width: '100%' }}>
                    <LinearProgress />
                </Box>)}
            </div>
            <div className="flex w-full">
                <Button variant="contained" sx={{ borderRadius: '0px', backgroundColor: '#4caf50', color: 'white', fontWeight: '700', borderBottomLeftRadius: '6px' }} className="w-full p-2 border hover:bg-[#81c784] disabled:bg-gray-200" onClick={handleStart} disabled={startDisable ? true : false}>Start</Button>
                <Button variant="contained" sx={{ borderRadius: '0px', backgroundColor: '#b71c1c', color: 'white', fontWeight: '700', borderBottomRightRadius: '6px' }} className="w-full p-2 border hover:bg-[#d32f2f] disabled:bg-gray-200" onClick={handleStop} disabled={stopDisable ? true : false}>Stop</Button>
            </div>
        </div>
    )
}

export default BumpWalletCard;