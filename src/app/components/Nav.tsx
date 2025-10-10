import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBagShopping, faSearch } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useState } from "react";

const Nav = () => {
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
    <div className="bg-[#0d0d0d] flex flex-row justify-between py-4 px-12">
      <h1 className="text-4xl text-center text-[#ffffff] font-[600] mt-2">
        <span className="text-[#ff9f09]">Food</span>tuck
      </h1>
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
      </nav>

      <div className="flex flex-row gap-8">
        <FontAwesomeIcon
          icon={faSearch}
          className="w-24 h-24 mt-4 text-[#fff]"
        />
        <FontAwesomeIcon icon={faBagShopping} className="mt-4 text-[#fff]" />
      </div>
    </div>
  );
};

export default Nav;
