import CombosList from "../components/Combos/CombosList";
import FeatureSection from "../components/FeatureSection";
import GaleriaSwiper from "../components/GaleriaSwiper";
import Gallery from "../components/Gallery";
import ComoComprar from "../components/Items";
import useCont from "../hooks/useCont";
import Testimonials from "./Testimonials";
const Inicio = () => {
    const { auth } = useCont();
    return (
        <>
            <div className="  ">
                <FeatureSection />
                <GaleriaSwiper />
                <CombosList />
                <div>
                    <h2 className="text-4xl text-center">Ideas para imanes personalizados</h2>

                    <Gallery />
                </div>
                <Testimonials />
            </div>
        </>
    );
}

export default Inicio;
