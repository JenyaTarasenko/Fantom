import React from 'react';
import what from '../../assets/image/WhatOne.svg';
import whatTwo from '../../assets/image/WhatTwo.svg';
function SectionWhat() {
    return (
        <div>
            <div className="flex flex-col justify-center items-center bg-black py-5 px-5 gap-5">
                <div className="flex flex-row justify-center gap-5  flex-wrap">
                    <img src={what} alt="WhatOne" className="w-full max-w-[400px] h-auto px-2 my-10" />
                    <div className="flex flex-col justify-start max-w-[700px]">
                        <hr class="border-t border-white w-full mt-10 px-10 " />
                        <h3 className="sm:text-4xl text-2xl font-medium text-white mt-5 uppercase">We know very well what to do</h3>
                        <p className="text-white uppercase mt-5 font-light">The documentation is the basis for drawing up a plan for engineering and construction and finishing works, calculating estimates, a schedule for financing and performing work, as well as directly for their implementation. Visualization of a design project in 3D space, which is evaluated and corrected by you. Regular visits by our specialist to the object.</p>
                    </div>
                </div>

                <div className='flex flex-row gap-5 flex-wrap justify-center'>
                    <div className='flex flex-col justify-start max-w-[400px] bg-white px-5 transform transition-transform duration-300 hover:scale-105'>
                        <h6 className='text-2xl font-medium text-black mt-5 uppercase'>Everything step by step</h6>
                        <p className='text-black mt-5 font-light text-sm'>Our designers will help you choose the right materials within your budget, advise you on the features of their operation, and managers, together with a construction engineer, will draw up a detailed estimate for the cost of procurement and work on their application at the facility.</p>
                        <div className='flex justify-between items-center mt-2'>
                            <p>More <span className="text-blue-500"></span></p>
                            <hr className="border-t border-black w-10 black" />
                        </div>
                    </div>
                    <div className='flex items-start justify-start'>
                        <img src={whatTwo} alt="WhatTwo" className="w-full max-w-[700px] h-auto bg-no-repeat" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SectionWhat;