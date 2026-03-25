import React from "react";
import { useContext } from "react";
import { AppContext } from "./App";
export default function User1() {
  const { user, setUser } = useContext(AppContext);
  const handleLogin = () => {
    setUser({ name: "Cathy", isLoggedIn: true });
  };
  const handleLogout = () => {
    setUser({ name: "", isLoggedIn: false });
  };
  return (
    <div style={{backgroundColor:"orange",padding:"10px"}}>
         <h1>User1 Component</h1>
      {!user.isLoggedIn ? (
        <button onClick={handleLogin}>Login</button>
      ) : (
        <>
          <p>{user.name}</p>
          <button onClick={handleLogout}>Logout</button>
        </>
      )}
    </div>
  );
}