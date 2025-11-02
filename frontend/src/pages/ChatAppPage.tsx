import Logout from "@/components/auth/logout";
import { Button } from "@/components/ui/button";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/useAuthStore";
import { toast } from "sonner";

const ChatAppPage = () => {
    const user = useAuthStore((s)=> s.user);

    const handleOnClick = async () => {
        try {
            await api.get('/users/test', {
                withCredentials: true
            });
            toast.success("API test thành công");
            console.log("Test API thành công");
        }
        catch (error) {
            console.error(error);
            toast.error("API test thất bại");
        }
    }
    return (
        <div>
            {user?.username}, welcome to ChatChit!
            <Logout />

            <Button onClick={handleOnClick}>Test</Button>
        </div>
    );

};

export default ChatAppPage;