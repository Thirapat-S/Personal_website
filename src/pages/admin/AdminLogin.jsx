import { useState } from "react";
import { signInToFirebase } from "./auth/adminAuth";
import { BiLoaderAlt } from "react-icons/bi";
import { useNavigate } from "react-router";

function AdminLogin() {

  let navigate = useNavigate();

  const [form, setForm] = useState({
    "email": "",
    "password": ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({
    "email": "",
    "password": ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const data = {...form, [name]: value};

    console.log(data);

    setForm(data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    let error = {};

    if (!form.email) {
      error.email = "Please enter email";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      error.email = "Email is invalid";
    }
    if (!form.password) {
      error.password = "Please enter password";
    }

    setError(error);

    if (Object.keys(error).length > 0) {
      setLoading(false);
      return;
    }

    const result = await signInToFirebase(form.email, form.password);

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }

    setLoading(false);
    navigate("/admin", { replace: true });
  }

  return (
    <div className="w-100 h-fit mx-auto my-10 border border-gray-300 p-3 text-center rounded-xl">
      <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
      <form 
        className="flex flex-col items-center gap-2"
        onSubmit={(e) => handleSubmit(e)}
      >
        <div className="input-box flex flex-col">
          <input 
            type="email" 
            name="email"
            className={`border ${error.email ? "border-red-500": "border-gray-200"} px-2 py-1 rounded text-xl`}
            placeholder="Enter email"
            value={form.email}
            onChange={(e) => handleChange(e)}
          />
          <span className="text-left text-red-500">{error.email ? error.email : ""}</span>
        </div>
        <div className="input-box flex flex-col">
          <input 
            type="password" 
            name="password"
            className={`border ${error.email ? "border-red-500": "border-gray-200"} px-2 py-1 rounded text-xl`}
            placeholder="Enter password"
            value={form.password}
            onChange={(e) => handleChange(e)}
          />
          <span className="text-left text-red-500">{error.password ? error.password : ""}</span>
        </div>
        <button 
          type="submit" 
          className="bg-blue-500 w-40 text-xl text-white font-bold rounded cursor-pointer hover:bg-blue-700 my-2 py-1 flex justify-center items-center"
        >{loading ? <BiLoaderAlt className="animate-spin w-6 h-6"/> : "Enter"}</button>
      </form>
    </div>
  );
}

export default AdminLogin;