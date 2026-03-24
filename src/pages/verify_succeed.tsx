import Button from '@mui/material/Button';
import HomeIcon from '@mui/icons-material/Home';
import IconVerify from '../assets/verify_email.png';

const VerifySucceed = () => {
    const handleHome = () => {
        window.location.href = '/';
    }
    return (
        <div className="flex flex-col justify-center gap-9 items-center">
            <div className='bg-blue-500 flex flex-col items-center justify-center py-6 w-full'>
                <img src={IconVerify} alt='verify'></img>
                <h1 className='text-white text-[36px]'>THANKS FOR CONFIRMING YOUR EMAIL!</h1>
                <h1 className='text-white text-[42px]'>Your email address is verified successfully</h1>
            </div>
            <div>
                <Button variant="contained" startIcon={<HomeIcon />} size='large' onClick={handleHome}>
                    Get Started
                </Button>
            </div>
        </div>
    )
}

export default VerifySucceed;