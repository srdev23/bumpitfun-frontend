// import { IconButton } from "@mui/material";
// import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined';
import React, { useEffect } from 'react';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';

import instance from '../../utils/axios';
import { commentInputData } from '../Utils/Interface';
import { updateNewData } from '../Utils/func';
import { mui_btn_back, mui_btn_hover, mui_btn_text } from '../Utils/const';

const CommentInput = ({ comment, username, ca, credits }: commentInputData) => {

    const [credit, setCredit] = React.useState(credits);

    const [commentValue, setCommentValue] = React.useState(comment);
    const [commentDisable, setCommentDisable] = React.useState(false);

    useEffect(() => {
        setCredit(credits);
    }, [credits])

    useEffect(() => {
        if (credit <= 0) {
            setCommentDisable(true);
        } else {
            setCommentDisable(true);
        }
    }, [credit])

    const handleCommentChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setCommentValue(event.target.value);
    }

    const handleComment = async () => {
        try {
            const response = await instance.post('/token/comment', {
                comment: commentValue,
                username: username,
                ca: ca
            })
            if (response.status === 200) {
                setCommentValue('');
                console.log('Comment Input Success!');
                await updateNewData(true);
            }
        } catch (error) {
            
        }
    }

    return (
        <div className="flex gap-2 w-full">
            <div className="w-full">
                <h1>Comment</h1>
                <div className='flex gap-2 items-center justify-between w-full'>
                    <div className="border border-border rounded-sm hover:border-input_hover w-[85%]">
                        <input type="text" className="bg-input w-full h-full p-2" placeholder="Enter your comment here..."
                            value={commentValue} onChange={handleCommentChange}
                            disabled={commentDisable ? true : false}></input>
                    </div>
                    <Button
                        sx={{
                            borderRadius: '0.375rem', display: 'flex', justifyContent: 'center', alignItems: 'center',
                            gap: '0.5rem', padding: 'auto 1rem', backgroundColor: mui_btn_back, 
                            color: mui_btn_text, fontWeight: '700',
                            ":hover": { backgroundColor: mui_btn_hover }
                        }}
                        variant="contained" endIcon={<SendIcon />} onClick={handleComment} disabled={commentDisable ? true : false}>
                        Comment
                    </Button>
                </div>
            </div>

            {/* <div className="w-[80px]">
                <h1>Repeats</h1>
                <div className="border p-1 rounded-[3px] hover:border-green-400"><input className="w-full px-[1px]" type="number" min={0} defaultValue={repeat}></input></div>
            </div>
            <div className="w-[50px]">
                <h1>Dup</h1>
                <IconButton onClick={() => duplicateComment}>
                    <ContentCopyOutlinedIcon fontSize="small" />
                </IconButton>
            </div> */}
        </div>
    )
}

export default CommentInput;