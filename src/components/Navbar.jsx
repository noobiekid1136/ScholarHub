import { useState, useEffect } from "react";
import { Link } from "react-scroll";
const Navbar = () => {
  const [sticky, setsticky] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 50 ? setsticky(true) : setsticky(false);
    });
  }, []);
  const [mobileMenu, setmobileMenu] = useState(false);

  const toggleMenu = () => {
    mobileMenu ? setmobileMenu(false) : setmobileMenu(true);
  };

  return (
    <nav
      className={`w-[90%] nav text-[#fff] py-1 px-[10%] fixed top-5 left-[4%] flex items-center justify-between z-10 rounded-full ml-4 mr-4 ${
        sticky ? "dark-nav" : ""
      }`}
    >
      <img className="w-[250px] logo" src={"/assets/newlogo2.png"} />
      <ul
        className={`flex gap-4 items-center ${
          mobileMenu ? "" : "hide-mobile-menu"
        }`}
      >
        {" "}
        <li>
          <Link to="hero" smooth={true} offset={0} duration={500}>
            Home
          </Link>
        </li>
        <li>
          <Link to="program" smooth={true} offset={-260} duration={500}>
            Program
          </Link>
        </li>
        <li>
          <Link to="about" smooth={true} offset={-150} duration={500}>
            About us
          </Link>
        </li>
        <li>
          <Link to="campus" smooth={true} offset={-260} duration={500}>
            Campus
          </Link>
        </li>
        <li>
          <Link to="testimonials" smooth={true} offset={-260} duration={500}>
            Testimonials
          </Link>
        </li>
        <li>
          <Link to="contact" smooth={true} offset={-260} duration={500}>
            <button className=" bg-[#fff] text-[#212121] py-4 px-6 text-[1rem] rounded-[2rem] border-spacing-0 outline-none btn ">
              {" "}
              Contact us
            </button>
          </Link>
        </li>
      </ul>
      <img
        className="menuicon"
        src={"/assets/menu-icon.png"}
        onClick={toggleMenu}
      />
    </nav>
  );
};

export default Navbar;
