import NavBar from "../../components/NavBar/NavBar";
import Footer from "../../components/Footer/Footer";
import DetailList from "../../components/DetailList/DetailList";
import DetailSection from "../../components/DetailSection/DetailSection";
import DetailDescription from "../../components/DetailDescription/DetailDescription";




function DetailPage() {
    return (
        <div>
            <NavBar />
            <DetailList />
            <DetailSection />
            <DetailDescription />
            <Footer />
        </div>
    );
}
export default DetailPage;