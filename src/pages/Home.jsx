import "react";
import usePageMeta from "../hooks/usePageMeta";
import Header from "../components/Header";
import Intro from "../components/Intro";
import Icons from "../components/Icons";
import ServicesComp from "../components/ServicesComponent";
import ServicesIcon from "../components/ServicesIcon";
import AboutComp from "../components/AboutComponent";
import ProjectsComp from "../components/ProjectsComponent";
import Footer from "../components/Footer";
import BtnContact from "../components/BtnContact";
import ProgrammingImg from "../images/programming.png";
import "../styles/app.css";

const Home = () => {
    usePageMeta({
        title: "Fenix Web | Diagnóstico y desarrollo web a medida",
        description:
            "Desarrollo web a medida, WordPress y diagnóstico web en Madrid y remoto. Mejora tu web para conseguir más clientes.",
        canonicalPath: "/",
    });
    return (
        <>
            <Header />
            <Intro />

            <img
                src={ProgrammingImg}
                alt="es una mujer de espaldas, programando"
                className="programming"
            />
            <Icons />
            <ServicesComp />
            <ServicesIcon />
            <AboutComp />
            <ProjectsComp />
            <BtnContact />
            <Footer />
        </>
    );
};

export default Home;
