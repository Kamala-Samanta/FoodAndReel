import React from "react";
import AuthForm from "../components/AuthForm";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PartnerRegister = () => {
  const navigate = useNavigate();
  const handleSubmit = async(e)=>{
    e.preventDefault();
    try{
      const { data } = await axios.post(
        "http://localhost:8000/api/auth/food-partner/register",
        {
          username: e.target.username.value,
          email: e.target.email.value,
          phone: e.target.phone.value,
          location: e.target.location.value,
          password: e.target.password.value,
        },
        { withCredentials: true }//important for cookie
      );
      console.log("Registration successful:", data);
      navigate("/create-food");
    }catch(error){
      console.error("Registration failed:", error.response ? error.response.data : error.message);
    }
  };
  return (
    <AuthForm
      badge="Food Partner"
      title="Join the marketplace"
      subtitle="List your kitchen, manage menus, and reach nearby customers."
      primaryAction="Create partner account"
      helperText="Already partnering with us?"
      helperLinkText="Sign in"
      helperHref="/food-partner/login"
      highlightTitle="Grow your reach"
      highlightTagline="Simple onboarding, transparent payouts, and tools built for delivery-first brands."
      bullets={[
        "Menu and availability controls",
        "Payouts with status updates",
        "Analytics for top dishes",
      ]}
      fields={[
        {
          name: "username",
          label: "Brand or kitchen name",
          type: "text",
          autoComplete: "organization",
          placeholder: "Golden Spoon Kitchen",
          required: true,
        },
        {
          name: "email",
          label: "Work email",
          type: "email",
          inputMode: "email",
          autoComplete: "email",
          placeholder: "team@kitchen.com",
          required: true,
        },
        {
          name: "phone",
          label: "Contact number",
          type: "tel",
          inputMode: "tel",
          autoComplete: "tel",
          placeholder: "+1 646 555 0199",
          required: true,
        },
        {
          name: "location",
          label: "Primary service area",
          type: "text",
          autoComplete: "address-level2",
          placeholder: "Brooklyn, NY",
          required: true,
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

export default PartnerRegister;
