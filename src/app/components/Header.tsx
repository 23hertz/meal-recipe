"use client";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBagShopping, faSearch } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

const Header = () => {
  const [isNavOpen, setIsNavOpen] = useState<boolean>(false);

  type NavItem = {
    name: string;
    href: string;
  };

  const navItems: NavItem[] = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "#" },
    { name: "Blogs", href: "#" },
    { name: "Pages", href: "#" },
    { name: "About", href: "#" },
    { name: "Shop", href: "/ShopList" },
    { name: "Contact", href: "#" },
  ];
  return (
    <div className="bg-red-800">
      <div className="flex align-center justify-between">
        <section className="MOBILE-MENU flex">
          <div className="mt-3">
            <div className="">
              <button
                onClick={() => setIsNavOpen(!isNavOpen)}
                className="flex flex-col space-y-1 focus:outline-none"
                aria-label="Toggle navigation"
              >
                <span
                  className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
                    isNavOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                ></span>
                <span
                  className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
                    isNavOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                ></span>
                <span
                  className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
                    isNavOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                ></span>
              </button>
            </div>
          </div>
        </section>

        <h1 className="text-4xl text-center text-[#ffffff] font-[600]">
          <span className="text-[#ff9f09]">Food</span>tuck
        </h1>

        <h3>you</h3>
      </div>

      <div className="">
        {/* <nav className="flex flex-row justify-between"> */}
        <nav className="hidden lg:flex justify-between space-x-6">
          <ul className="flex flex-wrap flex-row space-between space-x-2 h-16">
            {navItems.map((item, index) => (
              <li className="relative h-16 group" key={index}>
                <Link href={item.href} className="text-white leading-16 p-4">
                  {item.name}
                </Link>
                <span className="absolute left-1/2 top-10 w-2 h-2 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 transform -translate-x-1/2 translate-y-1 transition-all duration-300"></span>
              </li>
            ))}
          </ul>

          <div className="flex flex-row align-center justify-center">
            <div className="flex flex-row">
              <form action="" className="w-[311px] h-[57px] border-none ">
                <input
                  type="text"
                  name=""
                  id=""
                  placeholder="Search ..."
                  className="border   text-[#ffffff] border-[#ff9f09] w-[311px] h-[57px] rounded-4xl pl-4 focus:outline-none "
                />

                <FontAwesomeIcon
                  icon={faSearch}
                  className="absolute right-24 top-24 w-24 h-24 text-[#fff]"
                />
              </form>

              <FontAwesomeIcon
                icon={faBagShopping}
                className="mt-4 text-[#fff]"
              />
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Header;
