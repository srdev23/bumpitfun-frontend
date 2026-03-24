import { useState, useEffect } from "react";
import { useParams } from "react-router";
import instance from "../utils/axios";

import BumpWalletCard from "../components/Molecules/BumpWalletCard";
import CommentInput from "../components/Molecules/CommentInput";
import CopyButton from "../components/Molecules/CopyButton";

import { dispatch, useSelector } from "../store";
import { setLoading } from "../store/reducers/loading";
import { WalletProps } from "../types/states";
import { commentInputData } from "../components/Utils/Interface";
import { sliceFunc, updateNewData } from "../components/Utils/func";
interface TokenInfo {
    name: string;
    symbol: string;
    description: string | undefined;
    image: string | undefined;
    decimal: number;
    supply: number;
    freezeAuth: boolean;
    mintAuth: boolean;
    replies: { username: string, user: string, text: string }[];
}

const TokenInfo = () => {

    const { ca } = useParams();

    const user = useSelector((state: any) => state.userInfo.user);
    const customData = {
        username: user.username,
        credits: user.credits,
        wallets: user.wallets,
    }

    const [credit, setCredit] = useState<number>(0);
    const [wallet, setWallet] = useState<WalletProps[]>([]);
    const [commentInputList] = useState<commentInputData[]>([
        {
            username: '',
            ca: '',
            comment: "",
            repeat: 1,
            credits: 0
        }
    ]);

    useEffect(() => {
        setCredit(customData.credits);
        setWallet(customData.wallets);
    }, [customData])
    const [tokenInfo, setTokenInfo] = useState<TokenInfo>({
        name: "",
        symbol: "",
        description: "",
        image: "",
        decimal: 0,
        supply: 0,
        freezeAuth: false,
        mintAuth: false,
        replies: []
    });

    useEffect(() => {
        dispatch(setLoading(true));
        const fetchData = async () => {
            try {
                const response = await instance.get(`/token?ca=${ca}`);
                setTokenInfo(response.data.tokenInfo);
                if (response.status === 200) {
                    dispatch(setLoading(false));
                }
            } catch (error) {
                dispatch(setLoading(false));
            }
        }
        fetchData();
    }, [ca])
    useEffect(() => {
        updateNewData(true);
    }, [])

    return (
        <div className="text-textColor w-full border border-border bg-secondary rounded-md mt-1 px-3 pt-4 pb-3 xl:px-10 flex flex-col items-center h-full overflow-y-auto animate-fadeInRight">
            <div className={`flex flex-col gap-4 justify-between border border-border bg-primany rounded-xl px-8 py-6 w-full lg:w-full`}>
                <div className="flex gap-3 items-center w-full">
                    <img className="w-[50px] h-[50px] rounded-md" src={tokenInfo.image} alt="Token"></img>
                    <div className="flex flex-col w-full">
                        <span className="text-xl font-bold">{tokenInfo.name}({tokenInfo.symbol})</span>
                        <div className="flex items-center">
                            <a className="text-xl font-semibold text-[#199f80] hidden sm:flex" href={`https://pump.fun/${ca}`} target="_blank">{ca}</a>
                            <span className="text-xl font-semibold text-[#199f80] flex sm:hidden">{sliceFunc(ca || '')}</span>
                            <CopyButton target={ca || ""} />
                        </div>
                    </div>
                </div>
                {tokenInfo.replies.map((reply, index) => (
                    <div key={index} className="flex flex-col border-b gap-2 p-2">
                        <a className="text-[16px] font-bold" href={`https://solscan.io/account/${reply.user}`} target="_blank">{sliceFunc(reply.user)}</a>
                        <span className="text-sm">{reply.text ? reply.text : "        "}</span>
                    </div>
                ))}
                <div>
                    <span>Note: You won't see progress updates on commenting if you refresh the page</span>
                </div>
                {commentInputList.map((commentInput, index) => (
                    <CommentInput key={index} ca={ca || ""} credits={credit} username={customData.username} comment={commentInput.comment} repeat={commentInput.repeat}></CommentInput>
                ))}
                {/* <div className="flex justify-between">
                    <button>+Add Comments</button>
                    <button>Send Comments</button>
                </div> */}
                <div>
                    <span>Remaining Credits: {credit}</span>
                </div>
            </div>
            {wallet && wallet.length > 0 ? (
                <div className={`flex flex-wrap h-fit`}>
                    {wallet.length % 2 === 0 ? (
                        <div className={`flex justify-center md:justify-between flex-wrap gap-2 w-full`}>
                            {wallet.map((item, index) => (
                                <div key={index} className={`w-full md:w-[48%] lg:w-[49%]`}>
                                    <BumpWalletCard ca={ca} username={customData.username} balance={item.balance as number} address={item.address} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <>
                            {
                                wallet.length === 1 ? (
                                    <div className={`flex flex-wrap justify-center w-full`}>
                                        <div className={`w-full`}>
                                            <BumpWalletCard username={customData.username} balance={wallet[0].balance as number} address={wallet[0].address} />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="h-fit">
                                        <div className={`flex flex-wrap justify-center gap-2 md:justify-between w-full`}>
                                            {wallet.slice(0, wallet.length - 1).map((item, index) => (
                                                <div key={index} className={`w-full md:w-[48%] lg:w-[49%]`}>
                                                    <BumpWalletCard ca={ca} username={customData.username} balance={item.balance as number} address={item.address} />
                                                </div>
                                            ))}
                                        </div>
                                        <div className={`flex flex-wrap justify-center mt-2 w-full`}>
                                            <div className={`w-full md:w-[48%] lg:w-[49%]`}>
                                                <BumpWalletCard ca={ca} username={customData.username} balance={wallet[wallet.length - 1].balance as number} address={wallet[wallet.length - 1].address} />
                                            </div>
                                        </div>
                                    </div>
                                )
                            }
                        </>
                    )}
                </div>
            ) : (
                <p>No wallets available.</p>
            )}
            {/* <div className={`mt-5 flex flex-col gap-4 border border-border bg-primany rounded-xl px-8 pt-5 pb-6 w-full lg:w-full md:h-fit`}>

            </div> */}
            <div className="w-[90%] md:w-[95%] lg:w-full flex flex-col h-0 invisible">
                <div className="text-center w-full select-none">Multi-wallets are optional, they act as "multi-bots" for running bumps. You can still use one wallet (W1) for running bumpsddddd.</div>
            </div>
        </div>
    )
}

export default TokenInfo;