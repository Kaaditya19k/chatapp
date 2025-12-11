// import { useTheme } from "@emotion/react";
import { useTheme } from "@mui/material/styles";
import { Avatar, Box, Divider, IconButton, Stack, Switch,Menu,MenuItem } from "@mui/material";
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Logo from "../../assets/Images/logo.ico"
import { Nav_Buttons, Profile_Menu } from "../../data";
import { Gear } from "phosphor-react";
import { faker } from "@faker-js/faker";
import useSettings from "../../hooks/useSettings";



// import { faker } from "@faker-js/faker";
// import Nav_Buttons from "../../data"

//45 min to 
// const AntSwitch = styled(Switch)(({ theme }) => ({
//   width: 28,
//   height: 16,
//   padding: 0,
//   display: 'flex',
//   '&:active': {
//     '& .MuiSwitch-thumb': {
//       width: 15,
//     },
//     '& .MuiSwitch-switchBase.Mui-checked': {
//       transform: 'translateX(9px)',
//     },
//   },
//   '& .MuiSwitch-switchBase': {
//     padding: 2,
//     '&.Mui-checked': {
//       transform: 'translateX(12px)',
//       color: '#fff',
//       '& + .MuiSwitch-track': {
//         opacity: 1,
//         backgroundColor: '#1890ff',
//         ...theme.applyStyles('dark', {
//           backgroundColor: '#177ddc',
//         }),
//       },
//     },
//   },
//   '& .MuiSwitch-thumb': {
//     boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
//     width: 12,
//     height: 12,
//     borderRadius: 6,
//     transition: theme.transitions.create(['width'], {
//       duration: 200,
//     }),
//   },
//   '& .MuiSwitch-track': {
//     borderRadius: 16 / 2,
//     opacity: 1,
//     backgroundColor: 'rgba(0,0,0,.25)',
//     boxSizing: 'border-box',
//     ...theme.applyStyles('dark', {
//       backgroundColor: 'rgba(255,255,255,.35)',
//     }),
//   },
// }));


const DashboardLayout = () => {

  const theme = useTheme();

  const [selected, setSelected] = useState(0);

  console.log(theme)

  const {onToggleMode} = useSettings();


  const [anchorEl,setAnchorEl] = React.useState(null);
      const open = Boolean(anchorEl);
      const handleClick = (event) =>{
          setAnchorEl(event.currentTarget);
      };
      const handleClose = () =>{
          setAnchorEl(null);
      };

  return (
   <Stack direction= "row">

<>
      {/* Dashboard Layout */}

      <Box 
      p={2}
      sx = {{
        backgroundColor: theme.palette.background.paper, 
        boxShadow: "0px 0px 2px rgba(0, 0, 0, 0.25)", 
        height:"100vh", 
        width: 100
        }}>

        <Stack direction="column" alignItems = {"center"} justifyContent="space-between" sx = {{height: "100%"}} spacing={3}>

          <Stack alignItems={"center"} spacing={4}>
          <Box 
           sx = {{
            backgroundColor: theme.palette.primary.main,
            height:64,
            width: 64,
            borderRadius: 1.5
          }}>
            <img src = {Logo} alt = "Logo" />

          </Box>
          {/* sx = {{width: "max-content"}} direction="column" alignItems= "center" */}
          <Stack sx={{width: "max-content "}} direction="column" alignItems= "center" spacing={3}>
          {Nav_Buttons.map((el)=> (
            el.index === selected ?
            <Box sx = {{backgroundColor: theme.palette.primary.main, borderRadius: 1.5}}>

              <IconButton 
              sx={{width: "max-content", color: "#fff"}} 
              key={el.index}>
                {el.icon}
                </IconButton>
            </Box>

            : <IconButton 
            onClick={() =>{
              setSelected(el.index)
            }}
              sx={{width: "max-content", color: theme.palette.mode ==="light" ? "#000" : theme.palette.text.primary}} 
              key={el.index}>
                {el.icon}
                </IconButton>
            ))}

          <Divider sx= {{width: "48px"}}/>
          {selected === 3 ?
          <Box 
          p={1}
            sx = {{
              backgroundColor: theme.palette.primary.main,
              borderRadius: 1.5,
            }}>

          <IconButton sx = {{width: "max-content", color: "#fff"}}>
            <Gear/>
          </IconButton>
          </Box>
          :
          <IconButton onClick={() =>{
            setSelected(3)
          }}
          sx={{width: "max-content", color: theme.palette.mode ==="light" ? "#000" : theme.palette.text.primary}} >
            <Gear/>
          </IconButton>
}
          </Stack>     

          </Stack>


          <Stack spacing={4}>
            <Switch onChange={()=>{
                onToggleMode();
            }} defaultChecked/>
            <Avatar id = "basic-button" 
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick} 
        src={faker.image.avatar()}/>
            <Menu
                    id='basic-menu'
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleClose}
                    MenuListProps={{
                        'aria-labelledby': 'basic-button',
                    }}
                    anchorOrigin={{
                      vertical: "bottom",
                      horizontal: "right"
                    }}
                    transformOrigin={{
                      vertical: "bottom",
                      horizontal: "left"
                    }}
                    >
                        <Stack spacing={1} px={1}>
                            {Profile_Menu.map((el) =>(
                                <MenuItem onClick={handleClick}>
                                  <Stack sx = {{width: 100}} direction="row" alignItems={"center"} justifyContent={"space-between"}>
                                    <span>{el.title}</span>
                                    {el.icon}
                                    </Stack>
                                  </MenuItem>
                            ))}
                        </Stack>
                    </Menu>
          </Stack>


          </Stack>

      </Box>
      <Outlet />
    </>

   </Stack>
  );
};

export default DashboardLayout;
