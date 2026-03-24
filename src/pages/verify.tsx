import Button from '@mui/material/Button';
import HomeIcon from '@mui/icons-material/Home';
import IconVerify from '../assets/verify_email.png';
import { useEffect, useState } from 'react';

const Verify = () => {

    const [email, setEmail] = useState<string>('');
    const [username, setUserName] = useState<string>('');

    useEffect(() => {
        const email = window.localStorage.getItem('email');
        const username = window.localStorage.getItem('users');
        if (email) setEmail(email);
        if (username) setUserName(username);
    }, [])

    const handleHome = () => {
        window.location.href = '/';
    }
    return (
        <div className="flex flex-col justify-center items-center">
            <div className='bg-blue-500 flex flex-col items-center justify-center py-6 w-full'>
                <img src={IconVerify} alt='verify'></img>
                <h1 className='text-white text-[36px]'>Thanks for signing up!</h1>
                <h1 className='text-white text-[28px]'>Verify your e-mail address {'<' + email + '>'}</h1>
            </div>
            <div className='flex flex-col justify-center items-center py-6'>
                <span className='text-center text-[24px] font-medium'>Hi, @{username}!<br />You're almost ready to get started but your email address is not verified yet. <br /> Please click on the verify link from your email inbox.</span>
            </div>
            <div>
                <Button variant="contained" startIcon={<HomeIcon />} size='large' onClick={handleHome}>
                    Go to Home
                </Button>
            </div>
        </div>
    )
}

export default Verify;