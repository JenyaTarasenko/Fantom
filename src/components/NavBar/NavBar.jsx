import React, { useState } from "react";
import { X, Menu } from "lucide-react"; // иконки npm install lucide-react
import logo from "../../assets/image/fantom.svg";
import { Link, useLocation } from "react-router-dom";
// npm install react-router-hash-link    библиотека для прокрутки на секцию id="/#project-list"
import { HashLink } from "react-router-hash-link";




const NavBar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation(); // Получаем текущий путь для проверки ховер меню

    // функция для прверки пути и ховера меню
    const isActiveLink = (path) => {
        // Главная
        if (path === "/" && location.pathname === "/" && !location.hash) {
            return true;
        }

        // Портфолио
        if (path === "/#portfolio" && location.pathname === "/" && location.hash === "#portfolio") {
            return true;
        }

        // Миссия
        if (path === "/#mission" && location.pathname === "/" && location.hash === "#mission") {
            return true;
        }
        // Миссия
        if (path === "/#contact" && location.pathname === "/" && location.hash === "#contact") {
            return true;
        }


        return false;
    };


    // Функция для получения класса активной ссылки
    const getLinkClass = (path) => {
        const baseClass = "hover:text-black transition-colors duration-200 uppercase hover:underline underline-offset-4 transition-all duration-200";
        const activeClass = "text-gray-800  font-bold uppercase underline"; // Стиль для активной ссылки

        return isActiveLink(path)
            ? `${baseClass} ${activeClass}`
            : baseClass;
    };

    return (
        <>
            <nav className="fixed top-0 left-0 right-0 z-50 text-black bg-white shadow-md">
                <div className="flex items-center justify-between relative py-5">
                    {/* Лого слева */}
                    <div className="logo-menu sm:px-10 px-5">
                        <Link to="/">
                            <img src={logo} alt="Logo" className="w-[80px]" />
                        </Link>
                    </div>

                    {/* Центр меню */}
                    <ul className="hidden lg:flex gap-10 text-sm font-light tracking-widest absolute justify-center w-full pr-5 text-uppercase">
                        <li><Link to="/" className={getLinkClass("/")}>Home</Link></li>
                        {/* плавный скролл */}
                        {/* <HashLink smooth to="/detail" className={getLinkClass("/detail")}>
                            Mission
                        </HashLink> */}

                        {/* плавный скролл */}
                        <HashLink smooth to="/#portfolio" className={getLinkClass("/#portfolio")}>
                            Portfolio
                        </HashLink>

                        <HashLink smooth to="/#mission" className={getLinkClass("/#mission")}>
                            Services
                        </HashLink>

                        <HashLink smooth to="/contact" className={getLinkClass("/contact")}>
                            Contact
                        </HashLink>
                        {/* <li><Link to="/register">Register</Link></li>
                <li><Link to="/Login">Login</Link></li> */}

                    </ul>
                    {/* <div className="hidden lg:flex gap-5 flex-row items-center  px-10">
                        <img src={f} alt="facebook" />
                        <img src={insta} alt="instagram" />
                        <img src={twitter} alt="twitter" />
                    </div> */}



                    {/* Бургер справа (mobile) */}
                    {/* Анимационный бургер — центральные линии абсолютом */}
                    <div className="lg:hidden flex items-center justify-center px-5 z-50">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label={isOpen ? "Close menu" : "Open menu"}
                            className="relative w-10 h-10 flex items-center justify-center"
                        >
                            {/* общий контейнер для линий */}
                            <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                {/* Верхняя линия */}
                                <span
                                    className={`absolute block w-7 h-[3px] rounded-full bg-black transform transition-transform duration-300 ease-in-out origin-center
                                ${isOpen ? "rotate-45" : " -translate-y-2"}
                                `}
                                />

                                {/* Средняя линия */}
                                <span
                                    className={`absolute block w-7 h-[3px] rounded-full bg-black transform transition-all duration-300 ease-in-out origin-center
                                ${isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100"}
                                `}
                                />

                                {/* Нижняя линия */}
                                <span
                                    className={`absolute block w-7 h-[3px] rounded-full bg-black transform transition-transform duration-300 ease-in-out origin-center
                                ${isOpen ? "-rotate-45" : " translate-y-2"}
                                `}
                                />
                            </span>
                        </button>
                    </div>


                    {/* <div className="lg:hidden flex items-center justify-center px-5 z-50">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-md hover:bg-gray-700 transition-colors duration-200"
                        >
                            {isOpen ? <X size={40} /> : <Menu size={40} />}
                        </button>
                    </div> */}
                </div>
                {/* Меню на mobile */}

                <div
                    className={`
                            lg:hidden fixed top-0 right-0 h-full w-[70%] bg-white z-40 
                            flex flex-col items-center justify-center shadow-xl
                            transition-transform duration-300 
                            ${isOpen ? "translate-x-0" : "translate-x-full"}
                        `}
                >
                    <ul className="flex flex-col gap-10 text-xl font-light items-center">
                        <li><Link to="/" className={getLinkClass("/")}>Home</Link></li>

                        <HashLink smooth to="/#portfolio" className={getLinkClass("/#portfolio")}>
                            Portfolio
                        </HashLink>

                        {/* плавный скролл */}
                        <HashLink smooth to="/#mission" className={getLinkClass("/#mission")}>
                            Services
                        </HashLink>

                        <HashLink smooth to="/#contact" className={getLinkClass("/#contact")}>
                            Contact
                        </HashLink>
                    </ul>
                </div>

            </nav>
            <div className="border-t border-gray-200 w-full mt-20 px-1"></div>
        </>
    );
};

export default NavBar;