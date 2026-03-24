import React, { useEffect, useState } from "react";
import Avatar from '@mui/material/Avatar';

import useNotification from "../../hooks/useNotification";
// import Button from "../Button/Button";
import { IconButton } from "@mui/material";
import { Cached, Logout, ListSharp } from '@mui/icons-material';

import { useSelector } from "../../store";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import Logo from "./Logo";
// import { Sun, Moon, Axe } from "lucide-react";
import instance from "../../utils/axios";
import { fixedValue, sliceFunc } from "../Utils/func";
import { useMediaQuery, useTheme } from '@mui/material';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import { _third, mui_btn_icon_hover } from "../Utils/const";

interface TopNavbarProps {
  toggleSidebar: () => void;
}

const TopNavbar: React.FC<TopNavbarProps> = ({ toggleSidebar }) => {
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up('lg'));
  const { showNotification } = useNotification();
  const isLoading = useSelector((state) => state.loading.isLoading);

  const [inOpen, setInOpen] = React.useState(false);
  const [upOpen, setUpOpen] = React.useState(false);

  // Getting Data
  const user = useSelector((state) => state.userInfo.user);
  const [username, setUserName] = useState('');
  const [address, setAddress] = useState('');
  const [balancer, setBalancer] = React.useState(0);

  useEffect(() => {
    if (user.wallets.length > 0) {
      setUserName(user.username);
      setAddress(user.wallets[0].address);
      setBalancer(user.wallets[0].balance ?? 0);
    }
  }, [user])

  useEffect(() => {
    console.log("isLoading State:", isLoading);
  }, [isLoading]);
  // Use hooks
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate()

  // Open SignInModal, Logout
  const handleInClick = () => {
    setInOpen(!inOpen);
  };
  const handleUpClick = () => {
    setUpOpen(!upOpen);
  };
  const handleLogout = () => {
    showNotification("Successfully Logout!", "success");
    navigate('/');
    localStorage.clear()
    logout()
  }
  const handleRefresh = async () => {
    try {
      const response = await instance.get(`/wallet/refresh?address=${address}`);
      console.log(response.data.balance);
      setBalancer(response.data.balance);
    } catch (error) {

    }
  }

  return (
    <div className={`z-50 sticky top-[0px] bg-secondary border-b text-textColor border-border rounded-sm flex flex-col items-center justify-center w-full px-3 xl:px-0`}>
      <div className="flex w-full sm:max-w-[90%] md:max-w-[1420px] justify-between gap-2 items-center py-1">
        <div className="flex w-full items-center">
          {!isLargeScreen && (
            <div className="flex rounded-full">
              <IconButton onClick={toggleSidebar}>
                <ListSharp fontSize="large" color="success" />
              </IconButton>
            </div>
          )}
          <Logo />
        </div>

        <div className="flex items-center justify-between gap-3 w-fit sm:w-full px-1 md:px-0">
          {isLoggedIn ?
            <div className="flex items-center justify-end gap-4 w-full">
              <div className="items-center gap-2 hidden sm:flex">
                <div className="flex flex-col md:flex-row md:gap-2 items-start">
                  <div className="flex items-start">
                    <AccountBalanceWalletIcon />
                    <span className="font-semibold">{sliceFunc(address)}</span>
                  </div>
                  <div className="flex items-start text-white">
                    <span>{fixedValue(balancer)}</span>
                    {/* <span className="text-orange-500">&nbsp;SOL</span> */}
                  </div>
                </div>
                <div onClick={handleRefresh}
                  className="sm:flex rounded-md cursor-pointer">
                  <Cached sx={{
                    color: 'white',
                    "&:hover": {
                      color: mui_btn_icon_hover,
                    },
                  }} />
                </div>

              </div>
              {/* <Button
                style={{ textTransform: 'none' }}
                component="label"
                className='w-full'
                role={undefined}
                variant="outlined"
                onClick={() => { navigate('/token/tools') }}
                startIcon={<Axe fontSize="large" />}
              >
                <p className="text-lg">Tools</p>
              </Button> */}

              <div className="flex items-center gap-2">
                <p className="sm:flex font-semibold">{username}</p>
                <div className="cursor-pointer group relative flex gap-1.5 bg-opacity-80 text-[#f1f1f1] rounded-3xl hover:bg-opacity-70 transition font-semibold shadow-md">
                  <Avatar className="cursor-pointer" src="/static/images/avatar/1.jpg" />
                  <div
                    onClick={handleLogout}
                    className="absolute border border-border flex items-center gap-2  opacity-0 -bottom-full rounded-md mt-8 py-2 px-2 bg-primary bg-opacity-70 right-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    <Logout fontSize="small" />
                    <p className="text-nowrap">Log out</p>
                  </div>
                </div>
              </div>
            </div >
            :
            <div className="flex items-center gap-4 w-[90%]">
              <button
                onClick={handleInClick}
                className="cursor-pointer text-nowrap  bg-white relative inline-flex items-center justify-center gap-2 rounded-md text-lg font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-[#F5F5F5] hover:text-[#06B6D4] h-9  px-3"
              >
                Sign In
              </button>
              <button
                onClick={handleUpClick}
                className="cursor-pointer text-nowrap  bg-blue-300 relative inline-flex items-center justify-center gap-2 rounded-md text-lg font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-[#F5F5F5] hover:text-[#06B6D4] h-9 px-3"
              >
                Sign Up
              </button>
            </div>
          }
        </div >
      </div >
      {isLoading && (<Box sx={{ width: '100%' }}>
        <LinearProgress />
      </Box>)}
    </div >
  )
}

export default TopNavbar;

