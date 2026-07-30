import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../services/firebase";
import { BiLoaderAlt } from "react-icons/bi";

function AdminProtectRoute() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log(currentUser);
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <p className="text-center mt-10"> <BiLoaderAlt className="animate-spin w-6 h-6"/> Loading.... </p>;
  }

  if (!user) {
    return <Navigate to="/admin/login" replace/>;
  }

  return <Outlet />;
}

export default AdminProtectRoute;