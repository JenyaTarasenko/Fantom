import React from 'react'
import portfolio from '../../assets/image/portfolio.svg';

function Portfolio() {
    return (
        <div id="portfolio" className="flex flex-row justify-center mt-20 gap-5 px-5 flex-wrap bg-black py-5">
            <div className="flex flex-col text-left max-w-[550px] justify-start transform transition-transform duration-300 hover:scale-105">
                <hr className="border-t border-white w-full px-10" />
                <h2 className="text-3xl font-semibold uppercase text-white">Portfolio</h2>
                <p className="text-lg mt-5 uppercase text-white">The perfect combination of interior items creates a complete picture. Impressions about the apartment, decorated in a modern style - light, air, space, harmony. Our team are true professionals with extensive experience. Each of our employees has excellent coding skills to create the best websites.</p>
                <div className='flex justify-between items-center mt-10'>
                    <p className='text-white'>More <span className="text-white"></span></p>
                    <hr className="border-t border-white w-10 black" />
                </div>
            </div>
            <div className='flex justify-start items-start'>
                <img src={portfolio} alt="portfolio" className='w-[550px]' />
            </div>
        </div>
    );
}

export default Portfolio;
