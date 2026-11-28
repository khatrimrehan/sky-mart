import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { Auth } from "../context/MyContext";
import { toast } from "sonner";

const LoginPage = () => {
  let navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  let { registeredUser, loggedInUser, setLoggedInUser } = useContext(Auth);

  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const formSubmit = (data) => {
    let user = registeredUser.find((val) => {
      return val.email === data.email && val.password === data.password;
    });

    if (!user) {
      toast.error("Login failed", {
        description: "Invalid email or password, or user not found.",
        duration: 3000,
      });
      return;
    }

    setLoggedInUser(user);
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    toast.success("Login successful", {
      description: `Welcome back!`,
      duration: 1000,
      position: "top-left",
      richColors: false,
      style: {
        background: "#192129",
        color: "#ACB9C8",
        border: "1px solid #354555",
      },
      classNames: {
        title: "!text-lg !font-semibold",
        description: "!text-sm !text-[#8192A5]",
      },
    });
    navigate("/home");
    reset();
  };

  return (
    <div className="flex-1 bg-[#131415] text-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-[1220px] grid grid-cols-1 lg:grid-cols-2 items-center gap-16 lg:gap-28">
        {/* Left Section */}
        <div className="hidden lg:block">
          <div className="inline-flex items-center gap-2 bg-[#262728] rounded-full px-3 py-1.5 text-xs tracking-widest">
            <span className="w-2 h-2 rounded-full bg-blue-100"></span>
            WELCOME BACK
          </div>

          <h1 className="text-5xl xl:text-6xl font-light leading-[1.15] tracking-tight mt-6">
            Shop the future.
            <span className="block italic text-gray-300">Today.</span>
          </h1>

          <p className="text-[#999999] text-lg leading-relaxed mt-5 max-w-xl">
            Thousands of products, lightning-fast delivery, and prices that make
            your wallet happy.
          </p>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-3 mt-12">
            <div className="bg-[#1b1c1d] rounded-xl p-5">
              <h2 className="text-3xl font-medium">20K+</h2>
              <p className="text-xs text-gray-400 mt-1">PRODUCTS</p>
            </div>

            <div className="bg-[#1b1c1d] rounded-xl p-5">
              <h2 className="text-3xl font-medium">50K+</h2>
              <p className="text-xs text-gray-400 mt-1">USERS</p>
            </div>

            <div className="bg-[#1b1c1d] rounded-xl p-5">
              <h2 className="text-3xl font-medium items-center flex gap-1">
                4.9 <div className="text-blue-300 text-xl">★</div>
              </h2>
              <p className="text-xs text-gray-400 mt-1">RATING</p>
            </div>
          </div>

          {/* Security Text */}
          <div className="flex items-center gap-3 mt-12">
            <div className="flex -space-x-2">
              {["S", "M", "★"].map((item) => (
                <div
                  key={item}
                  className="w-7 h-7 rounded-full bg-[#303132] flex items-center justify-center text-xs"
                >
                  {item}
                </div>
              ))}
            </div>

            <p className="text-sm text-gray-400">
              Global standard TLS 1.3 encrypted checkout & accounts
            </p>
          </div>
        </div>

        {/* Right Section - Login Form */}
        <div className="w-full max-w-[500px] mx-auto bg-[#1b1c1c] rounded-xl px-4 py-7 lg:p-11 shadow-2xl border border-white/5">
          <h2 className="text-3xl lg:text-4xl font-medium tracking-tight">
            Sign in
          </h2>

          <p className="text-gray-400 mt-2 text-sm lg:text-lg">
            Enter your credentials to continue
          </p>

          <form className="mt-8" onSubmit={handleSubmit(formSubmit)}>
            {/* Email */}
            <div>
              <label className="block text-sm lg:text-lgtext-gray-300 mb-2">
                Email address
              </label>

              <div className="flex items-center gap-3 bg-[#101112] rounded-md px-4 border border-transparent focus-within:border-gray-500 transition">
                <Mail size={18} className="text-gray-400 shrink-0" />

                <input
                  {...register("email", {
                    required: "Email is Required",
                  })}
                  type="email"
                  placeholder="name@example.com"
                  className="w-full bg-transparent outline-none py-4 text-sm lg:text-lg placeholder:text-gray-600"
                />
              </div>
              {errors.email && (
                <p className="pt-2 pl-2 text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="mt-5">
              <label className="block text-sm lg:text-lg text-gray-300 mb-2">
                Password
              </label>

              <div className="flex items-center gap-3 bg-[#101112] rounded-md px-4 border border-transparent focus-within:border-gray-500 transition">
                <Lock size={18} className="text-gray-400 shrink-0" />

                <input
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Min 6 Char are Required",
                    },
                  })}
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••••••"
                  className="w-full bg-transparent outline-none py-4 text-sm lg:text-lgplaceholder:text-gray-600"
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-white cursor-pointer"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="pt-2 pl-2 text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="w-full text-sm lg:text-lg bg-white text-black flex items-center justify-center gap-3 rounded-md py-4 mt-8 font-medium hover:bg-gray-200 active:scale-[0.98] transition cursor-pointer"
            >
              Sign in
              <ArrowRight size={19} />
            </button>
          </form>

          {/* Registration Link */}
          <p className="text-center text-gray-400 text-sm lg:text-lg mt-8">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-white underline underline-offset-4 hover:text-gray-300"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
