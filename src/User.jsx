import React from "react";
import { useContext } from "react";
import { AppContext } from "./App";
export default function User() {
  const { user, setUser } = useContext(AppContext);
  const handleLogin = () => {
    setUser({ name: "John", isLoggedIn: true });
  };
  const handleLogout = () => {
    setUser({ name: "", isLoggedIn: false });
  };
  return (
    <div style={{backgroundColor:"yellow",padding:"10px"}}>
        <h1>User Component</h1>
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