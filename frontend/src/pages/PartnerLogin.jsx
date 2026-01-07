import React from 'react'
import AuthForm from '../components/AuthForm'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const PartnerLogin = () => {

  const navigate = useNavigate();

  const handleSubmit = async(e)=>{
    e.preventDefault();
    try{
      const {data} = await axios.post(
        "http://localhost:8000/api/auth/food-partner/login",
        {
          email: e.target.email.value,
          password: e.target.password.value,
        },
        { withCredentials: true }//important for cookie
      );
      console.log("Login successful:", data);
      navigate("/create-food");
    }
    catch(error){
      console.error("Login failed:", error.response ? error.response.data : error.message);
    }
  }
  return (
    <AuthForm
      badge="Food Partner"
      title="Partner sign in"
      subtitle="Access orders, menus, and delivery settings in one place."
      primaryAction="Sign in"
      helperText="New to the network?"
      helperLinkText="Create a partner account"
      helperHref="/food-partner/register"
      highlightTitle="Operational clarity"
      highlightTagline="Stay in sync with couriers, manage prep times, and keep customers informed."
      bullets={[
        'Real-time order status',
        'Prep-time buffers',
        'Menu toggles for stock-outs'
      ]}
      fields={[
        {
          name: 'email',
          label: 'Work email',
          type: 'email',
          inputMode: 'email',
          autoComplete: 'email',
          placeholder: 'team@kitchen.com',
          required: true
        },
        {
          name: 'password',
          label: 'Password',
          type: 'password',
          autoComplete: 'current-password',
          placeholder: 'Your password',
          required: true
        }
      ]}
      onClickFunc={handleSubmit}
    />
  )
}

export default PartnerLogin
