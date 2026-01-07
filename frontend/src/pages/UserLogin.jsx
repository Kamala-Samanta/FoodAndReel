import React from 'react'
import AuthForm from '../components/AuthForm'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const UserLogin = () => {
  const navigate = useNavigate();
  const handleSubmit = async(e)=>{
    e.preventDefault();
    try{
      const {data} = await axios.post(
        "http://localhost:8000/api/auth/user/login",
        {
          email: e.target.email.value,
          password: e.target.password.value,
        },
        { withCredentials: true }//important for cookie
      );
      console.log("Login successful:", data);
      navigate("/");
    }
    catch(error){
      console.error("Login failed:", error.response ? error.response.data : error.message);
    }
  }

  return (
    <AuthForm
      badge="User"
      title="Welcome back"
      subtitle="Sign in to continue your cart, delivery notes, and saved spots."
      primaryAction="Sign in"
      helperText="New to the app?"
      helperLinkText="Create an account"
      helperHref="/user/register"
      highlightTitle="Fast checkout"
      highlightTagline="Stay signed in on trusted devices and check out faster with saved addresses."
      bullets={[
        "Live delivery tracking",
        "Custom dietary filters",
        "Seamless payments",
      ]}
      fields={[
        {
          name: "email",
          label: "Email",
          type: "email",
          inputMode: "email",
          autoComplete: "email",
          placeholder: "you@example.com",
          required: true,
        },
        {
          name: "password",
          label: "Password",
          type: "password",
          autoComplete: "current-password",
          placeholder: "Your password",
          required: true,
        },
      ]}
      onClickFunc={handleSubmit}
    />
  );
}

export default UserLogin
