import about from '../../assets/image/girl.jpeg';

function AboutSection() {
    return (
        <div id="mission" className="flex flex-row flex-wrap justify-center  py-5 px-5 gap-5 mt-[100px] ">
            <div className="flex flex-col items-start max-w-[500px] text-left ">
                <div className="transform transition-transform duration-300 hover:scale-105">
                    <hr className="border-t border-black w-full  px-10" />
                    <h2 className="text-2xl font-medium text-black mt-2 uppercase">Our Mission make your dreams come true</h2>
                    <p className="text-black mt-10 uppercase">We will help you at every step: from the author's interior design, to repair and furniture selection. The team works every day to make the arrangement of your home as convenient and enjoyable as possible.</p>
                    <div className="flex justify-between items-center w-full mt-5">
                        <p>More</p>
                        <div className="h-[1px] w-10 bg-black"></div>
                    </div>
                </div>

                <div className="flex flex-col bg-black max-w-[500px] px-5 py-5 mt-[70px]">
                    <h6 className="text-2xl font-medium text-white mt-2 uppercase">We understand you</h6>
                    <p className="text-white mt-10 uppercase">We know the value of your personal time and do everything so that you do not waste it on unnecessary meetings, shopping trips, organizing meetings and monitoring performers. We know that repairs are a big expense for you, so we give you the opportunity to save your budget on everything from materials and furniture to services, without compromising the quality of goods and services.</p>
                </div>
            </div>
            <img src={about} alt="girl" className="w-full max-w-[500px] h-auto" />
        </div>
    )
}

export default AboutSection
