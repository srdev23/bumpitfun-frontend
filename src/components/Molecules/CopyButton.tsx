import React from "react";
import { IconButton, Tooltip } from "@mui/material";
import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { mui_btn_icon, mui_btn_icon_hover } from "../Utils/const";

interface CopyButtonProps {
    target: string;
}

const CopyButton: React.FC<CopyButtonProps> = ({ target }) => {
    const [isCopied, setIsCopied] = React.useState(false);
    const addressCopy = () => {
        navigator.clipboard.writeText(target)
            .then(() => {
                setIsCopied(true);
                setTimeout(() => setIsCopied(false), 3000);
                console.log(`"${target}" Copied`);
            })
            .catch(err => {
                console.error(`Error copying: ${err}`);
            });
    }
    return (
        <IconButton sx={{ color: mui_btn_icon, "&:hover": {color: mui_btn_icon_hover} }} onClick={() => addressCopy()}>
            {isCopied ? (
                <Tooltip
                    title={<p className="text-base">Copied</p>}
                    placement="top"
                >
                    <CheckCircleIcon fontSize="small" />
                </Tooltip>
            ) : (
                <Tooltip
                    title={<p className="text-base">Copy</p>}
                    placement="top"
                >
                    <ContentCopyOutlinedIcon fontSize="small" />
                </Tooltip>
            )}
        </IconButton>
    )
}

export default CopyButton;