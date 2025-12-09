import logo from "../../assets/image/fantom.svg";


function SectionText() {
    return (
        <div className="flex flex-col justify-center items-center mt-20 pb-10">
            <hr class="border-t border-black w-full px-10" />
            <div className="flex lg:flex-row flex-col gap-5">
                <h6 className="text-6xl font-semibold">WE CRATE THE FUTURE IN YOUR HOUSE</h6>
                <img src={logo} alt="logo" />
            </div>
            <hr class="border-t border-black w-full px-10" />
        </div>
    );
}

export default SectionText;
