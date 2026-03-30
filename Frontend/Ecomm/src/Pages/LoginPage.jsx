import React, { useState } from "react";
import Login from "../APIS/Api";
import { useAuth } from "../AuthContext/AuthContext";

const LoginPage = () => {
  const [state, setState] = useState("login");
  const [fileds, setFields] = useState({
    email: "",
    password: "",
  });

  const { login } = useAuth();
  const handleChange = (e) => {
    const { value, name } = e.target;
    setFields({ ...fileds, [name]: value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await Login(fileds);
      if (res?.data?.token && res?.status === 200) {
        login(res.data.token);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] text-gray-500 rounded-lg shadow-xl border border-gray-200 bg-white">
        <p className="text-2xl font-medium m-auto">
          <span className="text-indigo-500">User</span>{" "}
          {state === "login" ? "Login" : "Sign Up"}
        </p>
        {state === "register" && (
          <div className="w-full">
            <p>Name</p>
            <input
              onChange={handleChange}
              name="name"
              value={fileds.name}
              placeholder="type here"
              className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
              type="text"
              required
            />
          </div>
        )}
        <div className="w-full ">
          <p>Email</p>
          <input
            placeholder="type here"
            onChange={handleChange}
            name="email"
            value={fileds.email}
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
            type="email"
            required
          />
        </div>
        <div className="w-full ">
          <p>Password</p>
          <input
            placeholder="type here"
            onChange={handleChange}
            name="password"
            value={fileds.password}
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
            type="password"
            required
          />
        </div>
        {state === "register" ? (
          <p>
            Already have account?{" "}
            <span
              onClick={() => setState("login")}
              className="text-indigo-500 cursor-pointer"
            >
              click here
            </span>
          </p>
        ) : (
          <p>
            Create an account?{" "}
            <span
              onClick={() => setState("register")}
              className="text-indigo-500 cursor-pointer"
            >
              click here
            </span>
          </p>
        )}

        {state === "login" ? (
          <button
            className="bg-indigo-500 hover:bg-indigo-600 transition-all text-white w-full py-2 rounded-md cursor-pointer"
            onClick={handleLogin}
          >
            Login
          </button>
        ) : (
          <button className="bg-indigo-500 hover:bg-indigo-600 transition-all text-white w-full py-2 rounded-md cursor-pointer">
            Create
          </button>
        )}
      </form>
    </div>
  );
};

export default LoginPage;
