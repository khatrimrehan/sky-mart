import { Lock } from "lucide-react";

const AuthFooter = () => {
  return (
    <footer className=" bg-[#131415] border-t border-white/5 px-6 lg:px-10 py-4">

      <div className="flex flex-col lg:flex-row items-center justify-between gap-3 text-xs text-gray-500 max-w-[1210px] mx-auto">

        {/* Security */}
        <div className="flex items-center gap-2 tracking-widest">
          <Lock size={14} />
          256-BIT ENCRYPTED ARCHITECTURE
        </div>

        {/* Links */}
        <div className="flex items-center gap-5 lg:gap-7 whitespace-nowrap">
          <span className="hover:text-white transition cursor-pointer">
            Privacy Policy
          </span>

          <span className="hover:text-white transition cursor-pointer">
            Terms of Service
          </span>

          <span className="hover:text-white transition cursor-pointer">
            Security Standards
          </span>
        </div>

        {/* Copyright */}
        <p className="whitespace-nowrap">
          © {new Date().getFullYear()} SkyMart. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default AuthFooter;