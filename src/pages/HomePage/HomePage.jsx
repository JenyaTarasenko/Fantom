import NavBar from "../../components/NavBar/NavBar";
import HomeSection from "../../components/HomeSection/HomeSection";
import SectionText from "../../components/SectionText/SectionText";
import SectionWhat from "../../components/SectionWhat/SectionWhat";
import AboutSection from "../../components/AboutSection/AboutSection";
import Portfolio from "../../components/Portfolio/Portfolio";
import ListProduct from "../../components/ListProduct/ListProduct";
import Footer from "../../components/Footer/Footer";
import TextAnima from "../../components/TextAnima/TextAnima";

function HomePage() {
    return (
        <>
            <NavBar />
            <HomeSection />
            <SectionText />
            <SectionWhat />
            <AboutSection />
            <Portfolio />
            <ListProduct />
            <TextAnima />
            <Footer />
        </>
    );
}

export default HomePage;
