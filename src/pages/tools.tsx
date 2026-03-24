// import { useNavigate } from "react-router-dom";
import Card from "../components/Molecules/card";
import Dexlog from "../assets/dex.png"
import Button from "@mui/material/Button";

const Tools = () => {
    // const navigator = useNavigate();

    return (
        <div className="flex flex-col w-full rounded-md  border m-1">
            {/* <div> */}
            <p className="text-3xl font-bold px-12 py-2">Tools</p>
            {/* </div> */}

            <div className="lg:flex gap-4   w-full px-12 py-2  ">

                {/* <div className=" lg:flex lg:w-[20rem] w-full px-2 mt-40 justify-center gap-4 "> */}
                <div className="border text-center rounded-md bg-cardBg  h-[48rem] px-8 w-full">
                    <p className=" text-center text-textColor py-4 text-2xl font-semibold">Dex Checker</p>
                    <p className=" text-center text-textColor">Version 1.0</p>

                    <div className="pt-2 justify-center items-center flex flex-col gap-2">
                        <p className=" text-center text-textColor text-2xl text-wrap font-semibold">Check Pump.fun or Raydium tokens for Dexscreener payments.</p>
                    </div>

                    <div className="grid grid-cols-1 gap-4  pt-6 ">
                        <Card img={Dexlog} cardname="Check if dex has been paid!" desc="Not every dev tells the truth!" />
                    </div>
                    <div className=" py-10 flex flex-col gap-8 ">
                        <input type="text" placeholder="Enter Pump.fun link or token ..." className="w-full bg-cardBg rounded-md text-textColor px-4 py-2 border hover:border-green-300 focus-within:border-green-500" />
                        <Button
                            style={{ textTransform: 'none' }}
                            className="w-full "
                            color="success"
                            component="label"
                            role={undefined}
                            variant="contained"
                        >
                            <p className="py-1 text-lg">Check</p>
                        </Button>
                    </div>
                </div>

                <div className="border text-center rounded-md bg-cardBg h-[48rem] px px-8 w-full">
                    <p className="item-center justify-center felx py-8 ">Coming Soon</p>
                </div>

                <div className="border text-center rounded-md bg-cardBg h-[48rem] px px-8 w-full">
                    <p className="item-center justify-center felx py-8 ">Coming Soon</p>
                </div>

            </div>
        </div >
    );
};

export default Tools;