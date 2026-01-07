import React from "react";
import AuthForm from "../components/AuthForm";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserRegister = () => {
  const navigate = useNavigate();
  const handleSubmit = async(e)=>{
    e.preventDefault();
    try{
      const { data } = await axios.post(
        "http://localhost:8000/api/auth/user/register",
        {
          username: e.target.username.value,
          email: e.target.email.value,
          phone: e.target.phone.value,
          password: e.target.password.value,
        },
        { withCredentials: true }//important for cookie
      );
      console.log("Registration successful:", data);
      navigate("/");
    }catch(error){
      console.error("Registration failed:", error.response ? error.response.data : error.message);
    }
  }
  

  return (
    <AuthForm
      badge="User"
      title="Create your account"
      subtitle="A simple start to track orders, favourites, and secure checkout."
      primaryAction="Create account"
      helperText="Already have an account?"
      helperLinkText="Sign in"
      helperHref="/user/login"
      highlightTitle="Order in minutes"
      highlightTagline="Build your weekly plan, reorder favourites, and keep delivery instructions in sync across devices."
      bullets={[
        "Personalised picks based on your taste",
        "Delivery windows that fit your schedule",
        "One-tap reorder from order history",
      ]}
      fields={[
        {
          name: "username",
          label: "Full name",
          type: "text",
          autoComplete: "name",
          placeholder: "Jordan Carter",
          required: true,
        },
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
          name: "phone",
          label: "Mobile number",
          type: "tel",
          inputMode: "tel",
          autoComplete: "tel",
          placeholder: "+1 202 555 0142",
          required: false,
        },
        {
          name: "password",
          label: "Password",
          type: "password",
          autoComplete: "new-password",
          placeholder: "At least 8 characters",
          required: true,
        },
      ]}
      onClickFunc={handleSubmit}
    />
  );
};

export default UserRegister;
