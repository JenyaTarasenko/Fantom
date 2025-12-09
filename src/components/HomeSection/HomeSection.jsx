import React from "react";
import home from "../../assets/image/home.svg";
import ButtonBlack from "../Buttons/ButtonsBlack/ButtonBlack";
// библиотека для анимации npm install framer-motion
import { motion } from "framer-motion";

// анимация текста
function AnimatedText({ text, className }) {
    const letters = Array.from(text);

    return (
        <motion.h1 className={`lg:text-7xl text-5xl font-semibold flex flex-wrap ${className}`}>
            {letters.map((letter, index) => (
                <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                >
                    {letter === " " ? "\u00A0" : letter}
                </motion.span>
            ))}
        </motion.h1>
    );
}

function HomeSection() {
    return (
        <div>
            <div className="flex flex-row px-5 gap-5 mt-10 flex-wrap justify-center">
                <div className="flex flex-col max-w-[400px]">

                    <AnimatedText text="INTERIOR SOLUTIONS COMPANY" />
                    <p className="text-xl mt-5 uppercase ">We will turn the idea into reality. We do it when others refuse. If you have non-standard ideas, but you don't know how to turn them into reality, then come to us. Your ideas are our ideas.</p>
                    <ButtonBlack
                        to="/#portfolio"
                        className="mt-5"
                    >
                        Order a design
                    </ButtonBlack>
                </div>
                <img src={home} alt="" className="w-full max-w-[700px] h-auto px-2" />
            </div>
        </div>
    );
}
export default HomeSection;
