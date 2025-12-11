import { Stack, Box } from '@mui/material'
import React from 'react'
import { Chat_History } from '../../data'
import {DocMsg, LinkMsg, MediaMsg, ReplyMsg, TextMsg, Timeline} from './MsgTypes'



const Message = () => {
  return (
    <Box p={3}>
        <Stack spacing={3}>
            {Chat_History.map((el)=>{
                switch (el.type) {
                    case "divider":
                        //timeline
                        return<Timeline el={el}/>

                        case "msg":
                          switch (el.subtype) {
                            case "img":
                                //img
                                return <MediaMsg el={el}/>

                            case "doc":
                                //img
                                return <DocMsg el={el}/>

                            case "link":
                                //img
                                return <LinkMsg el={el}/>

                            case "reply":
                                //img
                                return <ReplyMsg el={el}/>

                            default:
                                //text
                                return <TextMsg el= {el}/>
                          }
                        // break;
                
                    default: <></>
                        
                }
            }
            )}
        </Stack>
    </Box>
  )
}

export default Message