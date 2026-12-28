import "react";
import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BtnContact from "../components/BtnContact";
import Photo from "../images/profile.png";
import "../styles/app.css";

const About = () => {
    usePageMeta({
        title: "Sobre mí | Fenix Web",
        description:
            "Soy Tania Sainz, psicóloga y desarrolladora web en Madrid. Ayudo a negocios pequeños a crear y mejorar su página web.",
        canonicalPath: "/about",
    });

    return (
        <>
            <Header />
            <h1 className="page-heading">Sobre mí</h1>
            <div className="about-content">
                <div className="photo-btn">
                    <div className="photo">
                        <img
                            src={Photo}
                            alt="profile photo"
                            className="profile-pic"
                        />
                    </div>
                    <BtnContact />
                </div>
                <div className="my-descr">
                    <p>
                        ¡Hola! Soy Tania, la responsable de Fenix Web Solutions.
                    </p>
                    <p>
                        Este proyecto nace de mi pasión por el desarrollo web,
                        el diseño y el marketing digital.{" "}
                    </p>
                    <p>
                        Soy psicóloga desde hace más de 15 años y me encanta la
                        tecnología, por eso decidí unir ambas pasiones y crear
                        webs que no solo se vean bien, sino que{" "}
                        <span style={{ color: "#268919" }}>
                            estén diseñadas para vender
                        </span>
                        .
                    </p>
                    <p>
                        Mi prioridad es ayudarte a crear una web que refleje la
                        esencia de tu negocio e impulse tus resultados.
                    </p>
                    <p className="about-tech">
                        Utilizo tecnologías modernas de desarrollo para que tu
                        web se adapte a cualquier dispositivo, mejorando así la
                        experiencia de usuario, lo que aumenta las posibilidades
                        de que tus visitas se conviertan en clientes. <br></br>
                        Aplico herramientas de análisis web y reviso cómo se
                        mueven las visitas por tu web para eliminar lo que frena
                        el contacto, manteniéndola siempre actualizada y en
                        continua mejora.
                    </p>
                    <p>
                        Visita mis{" "}
                        <Link to="/projects" className="text-link">
                            proyectos
                        </Link>{" "}
                        y verás todo lo que puedo hacer; tú pones la idea y yo,
                        tu web.{" "}
                        <Link to="/contact" className="text-link">
                            ¿Hablamos?
                        </Link>
                    </p>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default About;
