import { Link } from "react-router";
import {
  ShoppingBag,
  Package,
  Users,
  Star,
  Truck,
  ShieldCheck,
  HeartHandshake,
  ArrowRight,
  ArrowDownRight,
} from "lucide-react";

const About = () => {
  const stats = [
    { icon: Package, value: "20K+", label: "Products" },
    { icon: Users, value: "50K+", label: "Happy Customers" },
    { icon: Star, value: "4.9", label: "Average Rating" },
    { icon: Truck, value: "99%", label: "On-time Delivery" },
  ];

  const values = [
    {
      icon: ShieldCheck,
      title: "Trust",
      description:
        "Every product is verified for quality and authenticity before listing.",
    },
    {
      icon: Truck,
      title: "Speed",
      description:
        "We obsess over delivery times so your orders arrive when promised.",
    },
    {
      icon: HeartHandshake,
      title: "Community",
      description:
        "Built around real customer feedback, not just business metrics.",
    },
    {
      icon: Star,
      title: "Quality",
      description:
        "We curate the best — no filler, no junk, just great products.",
    },
  ];

  const team = [
    {
      name: "Rehan Khatri",
      role: "Founder & CEO",
      color: "bg-[#B4C6DB] text-[#26384D]",
    },
    {
      name: "Priya Mehta",
      role: "Head of Product",
      color: "bg-[#B5CFC2] text-[#294539]",
    },
    {
      name: "Rohan Verma",
      role: "Lead Engineer",
      color: "bg-[#C8BBD9] text-[#443451]",
    },
    {
      name: "Sneha Kapoor",
      role: "Design Director",
      color: "bg-[#DBBFC5] text-[#593740]",
    },
  ];

  return (
    <div className="padd text-white">
      <div className="max-w-[1180px] mx-auto">
        {/* Hero Section */}
        <section className="pb-4 lg:pt-2 lg:pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-end">
            {/* Left Section */}
            <div>
              <div className="w-14 h-14 lg:w-16 lg:h-16 bg-[#262728] border border-white/10 rounded-2xl flex items-center justify-center">
                <ShoppingBag size={32} className="text-blue-100" />
              </div>

              <div className="inline-flex items-center gap-2 bg-[#262728] rounded-full px-3 py-1.5 text-xs tracking-widest mt-6">
                <span className="w-2 h-2 rounded-full bg-blue-100"></span>
                GET TO KNOW US
              </div>

              <h1 className="text-4xl lg:text-6xl font-light tracking-tight mt-5">
                About <span className="text-blue-100">SkyMart.</span>
              </h1>

              <p className="text-base lg:text-2xl italic font-light text-gray-400 mt-3">
                More than just a marketplace.
              </p>
            </div>

            {/* Right Section */}
            <div className="lg:border-l lg:border-white/10 lg:pl-12">
              <p className="text-xs tracking-widest text-blue-100">
                01 / WHO WE ARE
              </p>

              <h2 className="text-2xl lg:text-3xl font-light tracking-tight mt-4">
                A better way to shop.
              </h2>

              <p className="text-sm lg:text-lg text-gray-400 leading-relaxed mt-4">
                SkyMart is a next-generation e-commerce platform built to make
                online shopping fast, fair, and enjoyable — for everyone.
              </p>

              <div className="flex items-center gap-2 mt-6">
                <ShieldCheck size={19} className="text-blue-100 shrink-0" />

                <p className="text-sm lg:text-base text-gray-400">
                  Built on trust. Designed for you.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Decorative Divider */}
          <div className="flex items-center justify-between border-t border-white/10 mt-8 lg:mt-12 pt-5">
            <p className="text-[10px] lg:text-xs tracking-widest text-gray-500">
              QUALITY. SIMPLICITY. TRUST.
            </p>

            <ArrowDownRight
              size={24}
              strokeWidth={1.5}
              className="text-gray-400"
            />
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mt-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#1b1c1c] border border-white/5 rounded-xl p-5 lg:p-8 text-center hover:border-white/20 hover:-translate-y-1 transition-all duration-300"
            >
              <stat.icon
                size={26}
                className="text-blue-100 mx-auto"
                strokeWidth={1.7}
              />

              <h2 className="text-2xl lg:text-3xl font-medium mt-4">
                {stat.value}
              </h2>

              <p className="text-xs lg:text-sm text-gray-400 mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </section>

        {/* Our Story */}
        <section className="mt-10 lg:mt-16 bg-[#1b1c1c] border border-white/5 rounded-2xl p-6 lg:p-10">
          <p className="text-xs tracking-widest text-blue-100">
            HOW IT ALL STARTED
          </p>

          <h2 className="text-2xl lg:text-4xl font-medium tracking-tight mt-3">
            Our Story.
          </h2>

          <div className="text-sm lg:text-lg text-gray-400 leading-relaxed space-y-4 mt-6">
            <p>
              SkyMart started in 2022 as a small side project — two engineers
              tired of bloated, slow e-commerce experiences. We asked ourselves:
              what if shopping online was actually enjoyable?
            </p>

            <p>
              Today, SkyMart brings together electronics, fashion, jewelry, and
              everyday essentials — all at prices that make sense.
            </p>

            <p>
              We're still the same team at heart: obsessed with speed,
              transparency, and making you feel good about every purchase you
              make here.
            </p>
          </div>
        </section>

        {/* Our Values */}
        <section className="mt-12 lg:mt-16">
          <h2 className="text-2xl lg:text-3xl font-medium tracking-tight text-center">
            What We Stand For
          </h2>

          <p className="text-sm lg:text-base text-gray-400 text-center mt-3">
            The principles behind everything we do.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="flex items-start gap-4 bg-[#1b1c1c] border border-white/5 rounded-xl p-5 lg:p-7 hover:border-white/20 transition duration-300"
              >
                <div className="bg-[#292b2d] rounded-xl p-3 shrink-0">
                  <value.icon
                    size={24}
                    strokeWidth={1.7}
                    className="text-blue-100"
                  />
                </div>

                <div>
                  <h3 className="text-base lg:text-xl font-medium">
                    {value.title}
                  </h3>

                  <p className="text-sm lg:text-base text-gray-400 leading-relaxed mt-2">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="mt-12 lg:mt-16">
          <h2 className="text-2xl lg:text-3xl font-medium tracking-tight text-center">
            Meet the Team
          </h2>

          <p className="text-sm lg:text-base text-gray-400 text-center mt-3">
            The people behind your shopping experience.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-[#1b1c1c] border border-white/5 rounded-xl p-5 lg:p-8 text-center hover:-translate-y-1 hover:border-white/20 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 lg:w-16 lg:h-16 ${member.color} rounded-2xl flex items-center justify-center mx-auto text-xl lg:text-2xl font-medium`}
                >
                  {member.name.charAt(0)}
                </div>

                <h3 className="text-sm lg:text-lg font-medium mt-4">
                  {member.name}
                </h3>

                <p className="text-xs lg:text-sm text-gray-400 mt-1">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Call To Action */}
        <section className="mt-12 lg:mt-16 relative overflow-hidden bg-[#1b1c1c] border border-white/10 rounded-2xl text-center px-6 py-10 lg:py-14">
          {/* Background Glow */}
          <div className="absolute w-64 h-64 bg-blue-100/5 blur-[90px] rounded-full top-0 left-1/2 -translate-x-1/2 pointer-events-none"></div>

          <div className="relative">
            <h2 className="text-3xl lg:text-4xl font-light tracking-tight">
              Ready to shop?
            </h2>

            <p className="text-sm lg:text-lg text-gray-400 mt-4">
              Discover thousands of products at unbeatable prices.
            </p>

            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-3 bg-white text-black rounded-lg px-6 lg:px-8 py-3 lg:py-4 mt-7 text-sm lg:text-lg font-medium hover:bg-gray-200 active:scale-95 transition"
            >
              Browse Products
              <ArrowRight size={19} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
