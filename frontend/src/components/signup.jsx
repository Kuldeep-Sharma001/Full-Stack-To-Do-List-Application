import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Signup() {
  const navigate = useNavigate();
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
  });

  async function handleSignup() {
    if (!signupData.name || !signupData.email || !signupData.password) {
      return toast.error("All fields are required");
    }

    const toastId = toast.loading("Creating account...");

    try {
      const response = await fetch("http://localhost:3001/signup", {
        method: "post",
        body: JSON.stringify(signupData),
        headers: { "Content-Type": "application/json" },
      });

      let result = await response.json();

      if (result) {
        toast.success("Account created! Please login.", { id: toastId });
        navigate("/login");
      } else {
        toast.error("Signup failed.", { id: toastId });
      }
    } catch (error) {
      toast.error("Something went wrong", { id: toastId });
      console.error(error);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg border border-gray-100">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Sign Up
        </h1>

        <div className="space-y-4">
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
              htmlFor="name"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              placeholder="Enter Your Name..."
              autoFocus
              onChange={(e) =>
                setSignupData({ ...signupData, name: e.target.value })
              }
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
              htmlFor="email"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              placeholder="Enter your email..."
              onChange={(e) =>
                setSignupData({ ...signupData, email: e.target.value })
              }
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
              htmlFor="password"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              placeholder="Choose a password..."
              onChange={(e) =>
                setSignupData({ ...signupData, password: e.target.value })
              }
            />
          </div>

          <button
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300 shadow-md mt-4"
            onClick={handleSignup}
          >
            Sign Up
          </button>

          <div className="text-center mt-4">
            <span className="text-gray-600 text-sm">
              Already have an account?{" "}
            </span>
            <NavLink
              to="/login"
              className="text-blue-600 hover:underline text-sm font-medium"
            >
              Log in
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}
