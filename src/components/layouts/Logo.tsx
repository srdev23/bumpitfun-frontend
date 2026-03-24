
import logo from "../../assets/logo.png"

const Logo = () => {
    return (
        <div className="flex flex-col w-full cursor-pointer text-textColor">
            <div className="flex gap-2 items-center">
                <img src={logo} className="w-12 h-full" alt="logo" />
                <div className="flex flex-col font-semibold">
                    <span className="font-mono leading-none font-bold text-xl w-full">BUMP IT</span>
                    <span className="font-mono leading-none text-lg">Bump & Volume Bots</span>
                </div>
            </div >
        </div >
    )
}
export default Logo;
