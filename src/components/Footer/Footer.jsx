import React from 'react';
import twitter from '../../assets/image/Twi.svg';
import google from '../../assets/image/Google.svg';
import instagram from '../../assets/image/Inst.svg';
import linkedin from '../../assets/image/Linkedin.svg';
import lok from '../../assets/image/lok.svg';
import phone from '../../assets/image/phone1.svg';



function Footer() {
    return (
        <div id="contact" className="flex justify-between items-start w-full uppercase flex-wrap">
            <div className="basis-[300px] flex-grow p-4 ">
                <hr className="border-t border-black w-full mt-20" />
                <p className="text-2xl font-semibold">Connect with us</p>
                <p className="text-sm font-light mt-5">Subscribe to get notified about new design and news. </p>
                <div className="flex justify-between items-center mt-10 py-2 bg-black w-full">
                    <img src={twitter} className='w-10 h-10 pl-3' alt="twitter" />
                    <img src={google} className='w-10 h-10' alt="google" />
                    <img src={instagram} className='w-8 h-10' alt="instagram" />
                    <img src={linkedin} className='w-10 h-10 pr-3' alt="linkedin" />
                </div>
            </div>
            <div className="basis-[300px] flex-grow p-4">
                <hr className="border-t border-black w-full mt-20" />
                <p className="text-2xl font-semibold">Location</p>
                <div className="flex flex-row items-center mt-5 gap-2">
                    <img src={lok} className='w-8 h-8' alt="twitter" />
                    <p>38 Main St, Lviv, Ukraine</p>
                </div>
                <div className="flex flex-row items-center mt-5 gap-2">
                    <img src={phone} className='w-8 h-8' alt="twitter" />
                    <p>+3 (8067) 123-4567</p>
                </div>
            </div>
            <div className="basis-[300px] flex-grow p-4">
                <hr className="border-t border-black w-full mt-20" />
                <p className="text-2xl font-semibold">Explore</p>
                <p className="text-sm font-light mt-5">About Us</p>
                <p className="text-sm font-light mt-5">Search</p>
                <p className="text-sm font-light mt-5">Blog</p>
            </div>
            <div className="basis-[300px] flex-grow p-4">
                <hr className="border-t border-black w-full mt-20" />
                <p className="text-2xl font-semibold">Policy</p>
                <p className="text-sm font-light mt-5">Contact Us</p>
                <p className="text-sm font-light mt-5">Privacy Policy</p>
                <p className="text-sm font-light mt-5">Terms of Service</p>
            </div>
            <div className="flex items-center pl-5 bg-black py-10 w-full">
                <p className="text-sm font-light text-white">© 2025 Create. All rights reserved.</p>
            </div>
        </div>
    );
}

export default Footer;
