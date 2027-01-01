import "react";
import { Link } from "react-router-dom";

const Intro = () => {
    return (
        <div className="intro_div">
            <p>
                Webs modernas que no solo se ven bien:
                <span className="green-text">
                    <strong> están diseñadas para vender</strong>.
                </span>
            </p>
            <br></br>
            Fenix Web Solutions crea la web perfecta para ti con las tecnologías
            más modernas y que mejor se adaptan a tu idea. <br></br> <br></br>
            Combino desarrollo técnico con psicología del consumidor para crear
            la web que tu negocio necesita y atraer clientes. Analizo su
            funcionamiento para que tu sitio web esté siempre al día y en
            continua mejora. <br></br> <br></br>
            Echa un ojo a los{" "}
            <Link to="/projects" className="text-link">
                proyectos
            </Link>{" "}
            y{" "}
            <Link to="/contact" className="text-link">
                contacta
            </Link>
            .{" "}
        </div>
    );
};

export default Intro;
