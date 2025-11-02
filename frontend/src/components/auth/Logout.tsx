import React from "react";

import { Button } from "../ui/button";
import { useAuthStore } from "@/store/useAuthStore";
import { useNavigate } from "react-router";

const Logout: React.FC = () => {

  const {signOut} = useAuthStore();
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/signin');
    }  
    catch (error) {
      console.error("Lỗi đăng xuất:", error);
    }   
  };
    return (
        <Button onClick={handleLogout} variant="outline" color="secondary">
            Đăng xuất
        </Button>
    );
}

export default Logout;