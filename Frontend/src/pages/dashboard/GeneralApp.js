// import React,{ lazy, Suspense } from "react";
import React from "react";
import Chats from "./Chats";
import { Stack, Box } from "@mui/material";
import Conversation from "../../components/Conversation";
import { useTheme } from "@mui/material/styles";
import Contact from "../../components/Contact";
import { useSelector } from "react-redux";

// const Cat = lazy(() => import("../../components/Cat"))

const GeneralApp = () => {
     const theme =useTheme();
     const {sideBar} = useSelector((store) => store.app);

  return (
   <Stack direction={"row"} sx={{width: "100%"}}>

   <Chats/>

   <Box sx={{
      height: "100%", 
      width: sideBar.open ? "calc(100vw - 740px)" : "calc(100vw - 420px)", 
      backgroundColor: theme.palette.mode === "light" ? "#F0F4FA": theme.palette.background.default}}>
    <Conversation/>
   </Box>

   {sideBar.open && <Contact/>}
   

   </Stack>
  );
};

export default GeneralApp;








































































































































 // <>
    //   <Suspense fallback= "Loading...">
    //     <Cat/>
    //   </Suspense>
    // </>