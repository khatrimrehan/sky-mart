import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  User,
  Mail,
  Lock,
  Shield,
  Eye,
  EyeOff,
  ArrowRight,
  SlidersHorizontal,
  Truck,
  Tags,
} from "lucide-react";
import { Auth } from "../context/MyContext";

const RegisterPage = () => {
  let { registeredUser, setRegisteredUser, setLoggedInUser } = useContext(Auth);
  let navigate = useNavigate();

  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  let formSubmit = (data) => {
    const userExists = registeredUser.some(
      (val) => val.email.toLowerCase() === data.email.toLowerCase(),
    );

    if (userExists) {
      toast.warning("Account already exists", {
        description: "Please sign in to your existing account.",
        duration: 4000,
      });

      navigate("/");
      return;
    }

    let arr = [...registeredUser, data];
    setRegisteredUser(arr);
    setLoggedInUser(data);

    localStorage.setItem("registeredUser", JSON.stringify(arr));
    localStorage.setItem("loggedInUser", JSON.stringify(data));

    toast.success("Registered successfully", {
      description: `Welcome! ${data.name} You have successfully Registered.`,
      duration: 3000,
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

    navigate("/Home");
    reset();
  };

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const features = [
    {
      icon: SlidersHorizontal,
      title: "Curated Premium Products",
      description:
        "Discover carefully selected products with exceptional quality and design.",
    },
    // {
    //   icon: Truck,
    //   title: "Priority Global Delivery",
    //   description:
    //     "Experience fast, reliable and secure delivery straight to your doorstep.",
    // },
    {
      icon: Tags,
      title: "Exclusive Access & Pricing",
      description:
        "Unlock exclusive collections, special offers and members-only deals.",
    },
  ];

  return (
    <div className="flex-1 bg-[#131415] text-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-[1220px] mt-20 grid grid-cols-1 lg:grid-cols-2 items-center gap-16 lg:gap-28">
        {/* Left Section */}
        <div className="hidden lg:block">
          <div className="inline-flex items-center gap-2 bg-[#262728] rounded-full px-3 py-1.5 text-xs tracking-widest">
            <span className="w-2 h-2 rounded-full bg-blue-100"></span>
            JOIN THE COLLECTIVE
          </div>

          <h1 className="text-5xl xl:text-6xl font-light leading-[1.15] tracking-tight mt-6">
            Discover more.
            <span className="block italic text-gray-300">Shop better.</span>
          </h1>

          <p className="text-[#999999] text-lg leading-relaxed mt-5 max-w-xl">
            Join a community of modern shoppers and discover exceptional
            products, exclusive offers, and a seamless shopping experience.
          </p>

          {/* Feature Cards */}
          <div className="flex flex-col gap-3 mt-10">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex items-start gap-4 bg-[#1b1c1d] rounded-xl p-5"
              >
                <div className="bg-[#292b2d] rounded-lg p-3 shrink-0">
                  <feature.icon size={22} className="text-blue-200" />
                </div>

                <div>
                  <h3 className="text-lg font-medium">{feature.title}</h3>

                  <p className="text-sm text-gray-400 leading-relaxed mt-1">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Card */}
          <div className="bg-[#1b1c1d] rounded-xl p-5 mt-8">
            <div className="flex items-center justify-between">
              <div className="flex -space-x-2">
                {["S", "M", "A", "+50K"].map((item) => (
                  <div
                    key={item}
                    className="w-9 h-9 rounded-full bg-[#303132] border-2 border-[#1b1c1d] flex items-center justify-center text-xs"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-blue-300">★</span>
                <span className="font-medium">4.9</span>
                <span className="text-gray-500 text-sm">/ 5.0</span>
              </div>
            </div>

            <h3 className="text-base font-medium mt-4">
              Trusted by over 50,000+ shoppers worldwide.
            </h3>

            <p className="text-sm text-gray-400 mt-2">
              A seamless shopping experience built around quality, convenience
              and trust.
            </p>
          </div>
        </div>

        {/* Right Section - Register Form */}
        <div className="w-full max-w-[550px] mx-auto bg-[#1b1c1c] rounded-xl px-4 py-7 lg:p-11 shadow-2xl border border-white/5">
          <p className="text-gray-400 text-xs tracking-widest mb-3">
            COLLECTIVE ACCESS
          </p>

          <h2 className="text-3xl lg:text-4xl font-medium tracking-tight">
            Create account
          </h2>

          <p className="text-gray-400 mt-2 text-sm lg:text-lg">
            Join us and start your shopping journey.
          </p>

          <form
            className="mt-8 flex flex-col  gap-3"
            onSubmit={handleSubmit(formSubmit)}
          >
            {/* Full Name */}
            <div>
              <label className="block text-sm lg:text-lg text-gray-300 mb-2">
                Full name
              </label>

              <div className="flex items-center gap-3 bg-[#101112] rounded-md px-4 border border-transparent focus-within:border-gray-500 transition">
                <User size={18} className="text-gray-400 shrink-0" />

                <input
                  {...register("name", {
                    required: "Name is required",
                  })}
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full min-w-0 bg-transparent outline-none py-4 text-sm lg:text-lg placeholder:text-gray-600"
                />
              </div>
              {errors.name && (
                <p className="pt-2 pl-2 text-red-500">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm lg:text-lg text-gray-300 mb-2">
                Email address
              </label>

              <div className="flex items-center gap-3 bg-[#101112] rounded-md px-4 border border-transparent focus-within:border-gray-500 transition">
                <Mail size={18} className="text-gray-400 shrink-0" />

                <input
                  {...register("email", {
                    required: "Email is required",
                  })}
                  type="email"
                  placeholder="name@example.com"
                  className="w-full min-w-0 bg-transparent outline-none py-4 text-sm lg:text-lg placeholder:text-gray-600"
                />
              </div>
              {errors.email && (
                <p className="pt-2 pl-2 text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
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
                  placeholder="Create a password"
                  className="w-full min-w-0 bg-transparent outline-none py-4 text-sm lg:text-lg placeholder:text-gray-600"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-white cursor-pointer shrink-0"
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

            {/* Confirm Password */}
            {/* <div>
              <label className="block text-sm lg:text-lg text-gray-300 mb-2">
                Confirm password
              </label>

              <div className="flex items-center gap-3 bg-[#101112] rounded-md px-4 border border-transparent focus-within:border-gray-500 transition">
                <Shield size={18} className="text-gray-400 shrink-0" />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  className="w-full min-w-0 bg-transparent outline-none py-4 text-sm lg:text-lg placeholder:text-gray-600"
                />

                <button
                  type="button"
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="text-gray-400 hover:text-white cursor-pointer shrink-0"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div> */}

            {/* Create Account Button */}
            <button
              type="submit"
              className="w-full text-sm lg:text-lg bg-white text-black flex items-center justify-center gap-3 rounded-md py-4 mt-3 font-medium hover:bg-gray-200 active:scale-[0.98] transition cursor-pointer"
            >
              Create account
              <ArrowRight size={19} />
            </button>
          </form>

          {/* Login Link */}
          <p className="text-center text-gray-400 text-sm lg:text-lg mt-8">
            Already have an account?{" "}
            <Link
              to="/"
              className="text-white underline underline-offset-4 hover:text-gray-300"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
