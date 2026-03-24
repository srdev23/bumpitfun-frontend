import * as React from 'react';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';

import { Box, Chip, Button, IconButton, Dialog, DialogContent, DialogTitle, Slide, SlideProps, InputLabel, MenuItem } from "@mui/material";
import Select, { SelectChangeEvent } from '@mui/material/Select';
import ShareIcon from '@mui/icons-material/Share';
import { Theme, useTheme } from '@mui/material/styles';

import avatar from '../../assets/avatar.svg'

const Transition = React.forwardRef<HTMLDivElement, SlideProps>(function Transition(props, ref) {
    return <Slide direction="left" ref={ref} {...props} />;
});
export default function Consolidate() {
    const theme = useTheme();
    const [walletType, setWalletType] = React.useState < string[] > ([]);
    
    const [MenuProps] = React.useState();

    const names: any[] = [];

    function getStyles(id: string, walletType: readonly string[], theme: Theme) {
        return {
            fontWeight:
                walletType.indexOf(id) === -1
                    ? theme.typography.fontWeightRegular
                    : theme.typography.fontWeightMedium,
        };
    }
    
    const handleChange = (event: SelectChangeEvent<typeof walletType>) => {
        const {
            target: { value },
        } = event;
        setWalletType(
            // On autofill we get a stringified value.
            typeof value === 'string' ? value.split(',') : value,
        );
    };
    const [consoli, setConsoli] = React.useState < boolean > (false);

    const handleCClickOpen = () => {
        setConsoli(true);
    };

    const handleCClose = () => {
        setConsoli(false);
    };


    const fixedModalStyles: React.CSSProperties = {
        position: 'fixed', // Change to fixed
        top: '100px', // Adjust vertical position
        width: '600px', /* Set your desired width */
        transform: 'none', // Prevent centering
    };

    return (
        <div>
            <div className="justify-center flex flex-col cursor-pointer items-center" onClick={handleCClickOpen}>
                <div className="border bg-green-500  items-center rounded-full p-3">
                    <ShareIcon fontSize="medium" />
                </div>
                Consolidate
            </div>

            {/* Consolidate */}
            <Dialog
                open={consoli}
                TransitionComponent={Transition}
                transitionDuration={500}
                keepMounted
                maxWidth="md"
                onClose={handleCClose}
                PaperProps={{
                    style: fixedModalStyles,
                }}
            >
                <DialogTitle className='flex max-w-full justify-between items-center gap-3'>
                    <p>Consolidate</p>
                    <IconButton>
                        <HighlightOffIcon onClick={handleCClose} />
                    </IconButton>
                </DialogTitle>

                <DialogContent>
                    <div className='max-w-full '>
                        {/* <div className="px-2 flex border rounded-md items-center bg-cardBg gap-4 py-2 border-blue-600"> */}
                        <div className="flex justify-between text-lg">
                            <div className="flex gap-2  text-lg items-center">
                                <p>WithDraw</p>
                                <img src={avatar} alt="" width={20} height={20} />
                                <p className="text-orange-400">SOL</p>
                            </div>
                            <div className="text-orange-400  text-lg">0.0000</div>
                        </div>

                        <InputLabel id="demo-multiple-chip-label">From</InputLabel>
                        <Select
                            labelId="demo-multiple-chip-label"
                            id="demo-multiple-chip"
                            multiple
                            displayEmpty
                            value={walletType || ''}
                            onChange={handleChange}
                            className="w-full"
                            renderValue={(selected) => {
                                if (selected.length === 0) {
                                    return <em>Select a wallet type</em>; // Placeholder text when no selection is made
                                }
                                return (
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                        {selected.map((value) => (
                                            <Chip key={value} label={value} />
                                        ))}
                                    </Box>
                                );
                            }}
                            MenuProps={MenuProps}
                            sx={{ border: 'none', '& .MuiSelect-select': { border: 'none' } }}
                        >
                            {names.map((name) => (
                                <MenuItem
                                    key={name.id}
                                    style={getStyles(name, walletType, theme)}
                                    value={name.label}
                                >
                                    <div className="justify-between w-full flex">
                                        <p className="text-end">{name.label}</p>
                                        <p className="text-start">{name.number}</p>
                                    </div>
                                </MenuItem>
                            ))}
                        </Select>


                        <InputLabel id="demo-multiple-chip-label">To</InputLabel>
                        <Select
                            labelId="demo-multiple-chip-label"
                            id="demo-multiple-chip"

                            displayEmpty
                            value={walletType || ''}
                            onChange={handleChange}
                            className="w-full"
                            renderValue={(selected) => {
                                if (selected.length === 0) {
                                    return <em>Select a wallet type</em>; // Placeholder text when no selection is made
                                }
                                return (
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                        {selected.map((value) => (
                                            <Chip key={value} label={value} />
                                        ))}
                                    </Box>
                                );
                            }}
                            MenuProps={MenuProps}
                            sx={{ border: 'none', '& .MuiSelect-select': { border: 'none' } }}
                        >
                            {names.map((name) => (
                                <MenuItem
                                    key={name.id}
                                    style={getStyles(name, walletType, theme)}
                                    value={name.label}
                                >
                                    <div className="justify-between w-full flex">
                                        <p className="text-end">{name.label}</p>
                                        <p className="text-start">{name.number}</p>
                                    </div>
                                </MenuItem>
                            ))}
                        </Select>

                    </div>
                    <div className='py-8'>
                        <Button
                            style={{ textTransform: 'none' }}
                            color="success"
                            className="w-full"
                            component="label"
                            role={undefined}
                            variant="contained"
                        >
                            <p className='text-lg'>Consolidate</p>
                        </Button>
                    </div>
                </DialogContent >
            </Dialog >

        </div >
    );
}