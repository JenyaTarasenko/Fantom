import React, { useState, useEffect } from "react";


function TextAnima() {
    const texts = [
        "WE CREATE THE FUTURE IN YOUR HOUSE",
        "WE DESIGN YOUR DIGITAL WORLD",
        "WE BUILD UNIQUE WEBSITES"
    ];

    const [index, setIndex] = useState(0);
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            // плавно скрыть
            setVisible(false);

            setTimeout(() => {
                // смена текста
                setIndex(prev => (prev + 1) % texts.length);
                // показываем новый
                setVisible(true);
            }, 500); // длительность исчезания текста
        }, 3000); // смена текста каждые 3 секунды

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col justify-center items-center mt-20 pb-10">


            <div className="flex lg:flex-row flex-col gap-5">

                {/* ТЕКСТ С АНИМАЦИЕЙ */}
                <h6
                    className={`
                        text-6xl font-semibold transition-opacity duration-500
                        ${visible ? "opacity-100" : "opacity-0"}
                    `}
                >
                    {texts[index]}
                </h6>

            </div>

        </div>
    );
}

export default TextAnima;
