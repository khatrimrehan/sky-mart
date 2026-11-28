const AuthFooter = () => {
  return (
    <footer className=" bg-[#131415] border-t border-white/5 py-3 lg:px-6 lg:px-10 lg:py-4">
      <div className="flex flex-col items-center justify-center gap-3 text-xs lg:text-base text-white/30 max-w-[1210px] mx-auto">
        {/* Copyright */}
        <p className="whitespace-nowrap tracking-widest">
          © {new Date().getFullYear()} SkyMart. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default AuthFooter;
