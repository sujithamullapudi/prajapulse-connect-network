
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-soft-purple via-background to-soft-blue p-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-6 flex justify-center">
          <div className="rounded-full bg-red-100 p-6">
            <ShieldAlert className="h-12 w-12 text-red-500" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Access Denied</h1>
        <p className="text-gray-600 mb-8">
          You don't have permission to access this page. Please contact your administrator if you believe this is an error.
        </p>
        <div className="flex flex-col space-y-4">
          <Button 
            className="w-full bg-brand-500 hover:bg-brand-600 text-white"
            onClick={() => navigate("/dashboard")}
          >
            Return to Dashboard
          </Button>
          <Button 
            variant="outline"
            className="w-full border-brand-200 text-brand-700"
            onClick={() => navigate("/login")}
          >
            Login as Different User
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
