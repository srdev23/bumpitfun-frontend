import * as React from 'react';
import { Outlet } from 'react-router-dom';
import { useMediaQuery, useTheme } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import TopNavbar from "./TopNavbar";
import SideBar from "./SideBar";
import { useSelector } from 'react-redux';

const PageLayout = () => {

    const darkTheme = createTheme({
        palette: {
            mode: 'dark',
        },
    });

    const isRemembered = useSelector((state: any) => state.userInfo.user.isRemember);

    const theme = useTheme();

    const isLargeScreen = useMediaQuery(theme.breakpoints.up('lg'));

    const isInitialRender = React.useRef(true);

    const [isSidebarVisible, setIsSidebarVisible] = React.useState(isLargeScreen);

    React.useEffect(() => {
        setIsSidebarVisible(isLargeScreen);
    }, [isLargeScreen]);

    React.useEffect(() => {
        if (isInitialRender.current) {
            isInitialRender.current = false;
            return;
        }
        if (isRemembered) {
            // window.alert('Is remembered')
        } else {
            // window.alert('Is not remembered')
            // const handleBeforeUnload = () => {
            //     window.localStorage.clear();
            //     window.sessionStorage.clear();
            // }
            // window.addEventListener('beforeunload', handleBeforeUnload);

            // return () => {
            //     window.removeEventListener('beforeunload', handleBeforeUnload);
            // }
        }
    }, [isRemembered])
    const toggleSidebar = () => {
        setIsSidebarVisible((prev) => !prev); // Toggle sidebar visibility
    };

    return (
        <ThemeProvider theme={darkTheme}>
            <CssBaseline />
            <div className="h-[100vh] bg-primary flex justify-center">
                <div className='flex flex-col gap-2 items-center justify-start w-full h-full'>
                    <TopNavbar toggleSidebar={toggleSidebar} />
                    <div className='xl:max-w-[1420px]'>
                        <div className="flex mt-[0px] h-[90vh] w-full">
                            <div className="sticky flex gap-2 w-full">
                                {isSidebarVisible && <SideBar toggleSidebar={toggleSidebar} isSidebarVisible={isSidebarVisible} />}
                                <Outlet />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ThemeProvider>
    )
}

export default PageLayout;