import React from "react";
import { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { Button } from "@mui/material";

function Login() {

    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");

    const verifyLogin = (email, password) => {
        console.log(email + " " + password);
    }

  return (
    <div>
      <Box
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: "25ch" } }}
        noValidate
        autoComplete="off"
      >
        <TextField id="email" label="Email" variant="outlined" 
            onChange={(e) => setEmail(e.target.value)}/>
        <TextField id="password" label="Password" variant="outlined" 
            onChange={(e) => setPassword(e.target.value)}/>
      </Box>
      <Button onClick={() => verifyLogin(email, password)}>Login</Button>
      
    </div>
  );
}

export default Login;
