import React from "react";
import loginHero from "../../assets/images/loginHero.jpg";
export const AuthLayout = ({ children }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 h-screen">
      <div className="px-12 pt-8 pb-12">
        <h2 className="text-lg font-medium text-black">Expense Tracker</h2>
        <div className="mt-10 md:mt-0">{children}</div>
      </div>
      <div className="h-3/4 md:h-full flex flex-col justify-center">
        <img src={loginHero} className="" alt="Login Hero image" />
      </div>
    </div>
  );
};
