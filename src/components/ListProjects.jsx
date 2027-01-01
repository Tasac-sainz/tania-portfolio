import "react";
import { Link } from "react-router-dom";
import FeatureIcon from "../images/feature-icon.png";
import JSIcon from "../images/js-icon.png";
import ApiIcon from "../images/api-icon.png";
import SassIcon from "../images/sass-icon.png";
import GitIcon from "../images/github-icon.png";
import WebIcon from "../images/web.png";
import Node from "../images/node-icon.png";
import Postman from "../images/postman-icon.png";
import React from "../images/react-icon.png";
import CSSicon from "../images/css-icon.png";
import MySQL from "../images/mysql-icon.png";
import WordPress from "../images/wordpress-icon.png";
import uxui from "../images/UX_UI-icon.png";
import cro from "../images/cro-icon.png";
import Ga from "../images/ga4-icon.png";
import clarity from "../images/clarity-icon.png";
import CoolImg from "../images/cool-projects.png";
import EcomImg from "../images/ecommerce-page.png";
import HarryImg from "../images/harry-page.png";
import RecipesImg from "../images/recipes-page.png";
import TechtronicImg from "../images/techtronic-page.png";
import BeautycoachImg from "../images/beautycoach-page.png";
import FamiliaImg from "../images/somos_familia.png";
import CanineImg from "../images/canine-service-page.png";
import "../styles/listprojects.css";

const ListProjects = () => {
    const techsIcons = {
        js: JSIcon,
        api: ApiIcon,
        sass: SassIcon,
        react: React,
        node: Node,
        postman: Postman,
        css: CSSicon,
        mysql: MySQL,
        wp: WordPress,
        uxui: uxui,
        cro: cro,
        ga: Ga,
        clarity: clarity,
    };

    const projects = [
        {
            nameproj: "Canine-service",
            resume: "Canine-Service quería saber cómo se comportaba su web y necesitaba un rediseño que la hiciera coherente con su marca y aumentar el número de contactos.",
            description:
                "Inicié el proyecto con un diagnóstico para detectar las áreas de mejora y, en coordinación con el cliente, definimos los cambios a implementar: optimización de imágenes y vídeos, mayor velocidad de carga, modernización del diseño, rediseño de los servicios, mejora de la gestión de citas y adaptación a cualquier dispositivo. El resultado es una web más atractiva, funcional y coherente con la marca, que ha aumentado los contactos y las solicitudes de información.",
            features:
                "Formulario de contacto, videos incrustrados, secciones de: servicios, reseñas, videos y contacto con integración en Calendly para agendamiento de citas con pop-ups, faq y páginas de aviso legal, política de cookies y política de privacidad.",
            techs: ["wp", "css", "ga", "clarity", "cro", "uxui"],
            web: "https://canine-service.com/adiestramiento-presencial_v-2/",
            repo: "https://github.com/Tasac-sainz",
            pic: CanineImg,
        },
        {
            nameproj: "Somos Familia",
            resume: "El encargo consistía en crear una web informativa que permitiera conocer servicios veterinarios con filosofía de trato amable en la Sierra Norte de Madrid.",
            description:
                "Esta web informativa está realizada con herramientas profesionales de desarrollo, más estables que WordPress y  con consumo de API y enlaces a otras páginas web de interés para que los usuarios no sólo accedan a la información sobre los servicios veterinarios, sino que también disfruten navegando por la web. Su diseño responsive garantiza que sea vea genial en cualquier dispositivo.",
            features:
                "Formulario de contacto, buscador de razas de perros con descripciones de carácter e imágenes, generador de imágenes de gatos a través de una API.",
            techs: ["js", "css", "api", "uxui"],
            web: "https://tasac-sainz.github.io/somosfamilia/",
            repo: "https://github.com/Tasac-sainz/somosfamilia",
            pic: FamiliaImg,
        },
        {
            nameproj: "Beauty Coach",
            resume: "Diseñada muchos años atrás, esta web de servicios de belleza necesitaba un rediseño y actualización de contenidos.",
            description:
                "En este caso, partimos de su web realizada en WordPress para modernizarla no sólo a nivel estéstio, sino también con nuevos contenidos y eliminando elementos obsoletos. Implementamos animaciones y efectos de transición que hacen que la web sea más atractiva.",
            features:
                "Formulario de contacto, galería de imágenes, secciones de: servicios, reseñas, contacto con mapa, páginas de aviso legal, política de cookies y política de privacidad.",
            techs: ["wp", "css", "uxui"],
            web: "https://beatrizbeautycoach.com/",
            repo: "https://github.com/Tasac-sainz",
            pic: BeautycoachImg,
        },
        {
            nameproj: "All for You",
            resume: "Tu tienda online: e-commerce.",
            description:
                "Se trata de un modelo de e-commerce que permite a los usuarios navegar por los productos, añadirlos al carrito de compra, aumentar, disminuir y eliminar productos del carrito y hacer un subtotal del precio final. Esta web está diseñada únicamente para mostrarte que también te puedo ayudar a crear tu tienda online.",
            features:
                "Productos de API Rest, opción de búsqueda y reset, gestión completa de carrrito de compra (añadir, aumentar, disminuir, vaciar...), suma de importe total, almacenamiento local del cliente...",
            techs: ["js", "api", "sass", "css", "uxui"],
            web: "https://tasac-sainz.github.io/tienda-online-all-for-you/",
            repo: "https://github.com/Tasac-sainz/tienda-online-all-for-you",
            pic: EcomImg,
        },
        {
            nameproj: "Recetas Four for Love",
            resume: "Libro de Recetas familiares para llevar siempre contigo.",
            description:
                "La idea de este proyecto es crear un libro de recetas familiares que pueda consultarse desde cualquier dispositivo y que permita añadir nuevas recetas y consultar las ya existentes. Desarrollada con React y NodeJS, permite a los usuarios registrarse e iniciar sesión para poder añadir sus propias recetas y consultar las de otros miembros de la familia.",
            features:
                "Registro e inicio de sesión, creacción y consulta de recetas, almacenamiento local de usuario.",
            techs: ["react", "node", "postman", "mysql", "css", "uxui"],
            web: "https://tasac-sainz.github.io/recetas-four-for-love/",
            repo: "https://github.com/Tasac-sainz/recetas-four-for-love",
            pic: RecipesImg,
        },
        {
            nameproj: "Blog Techtronic",
            resume: "Proyecto Full Stack de Blog Tecnológico.",
            description:
                "Web de blog tecnológico desarrollada con React y NodeJS; a través de una Base de Datos MySQL, se sirven las noticias de la Base de Datos al frontend y cuenta con un widget de clima que gracias a un servicio API, ofrece la temperatura y clima en la ubicación actual además de permitir la búsqueda del clima en cualquier ciudad del mundo.",
            features:
                "Búsqueda del clima en cualquier ciudad del mundo y obtención de información meteorológica en tiempo real, consulta de las noticas publicadas en el blog.",
            techs: [
                "react",
                "node",
                "postman",
                "mysql",
                "css",
                "api",
                "js",
                "uxui",
            ],
            web: "https://tasac-sainz.github.io/techtronic_blog/",
            repo: "https://github.com/Tasac-sainz/techtronic_blog",
            pic: TechtronicImg,
        },
        {
            nameproj: "Cool Projects",
            resume: "Base de Datos de Proyectos Tecnológicos.",
            description:
                "La idea de esta plataforma nace de la necesidad de visibilizar a las desarrolladoras web del futuro con sus mejores proyectos y que puedan ser consultados por cualquier persona interesada en el desarrollo web. Desarrollada con React y NodeJS, permite a las usuarias registrarse e iniciar sesión para poder publicar sus proyectos y consultar los de otras desarrolladoras.",
            features:
                "Publicación de proyecto, consulta de listado de proyectos, vista de detalle con enlaces a la demo del proyecto y al perfil de GitHub de su autor/a.",
            techs: ["react", "node", "postman", "mysql", "css", "uxui"],
            web: "https://cool-projects.onrender.com",
            repo: "https://github.com/Tasac-sainz/cool-projects",
            pic: CoolImg,
        },
        {
            nameproj: "Buscador de Harry Potter",
            resume: "API Rest de búsqueda de personajes y página de detalle.",
            description:
                "Se trata de una práctica divertida y curiosa para buscar personajes de Harry Potter y visualizar su información en detalle, utiliando la información disponible en la API de Harry Potter.",
            features:
                "Listado de personajes, búsqueda por tres posibles filtros: nombre, casa y género, limpieza de filtros y página de detalle de cada personaje.",
            techs: ["react", "api", "css"],
            web: "http://tasac-sainz.github.io/buscador_harry-potter/",
            repo: "https://github.com/Tasac-sainz/buscador_harry-potter",
            pic: HarryImg,
        },
    ];
    return (
        <>
            <h2 className="project-title">
                {" "}
                <Link to="/projects">
                    <i>Algunos de mis trabajos...</i>
                </Link>
            </h2>

            <div className="scroll-container">
                <ul className="list-container">
                    {projects.map((project, i) => (
                        <li className="card" key={i}>
                            <div className="title-card">
                                <div className="nameproj-cont">
                                    {project.nameproj}
                                </div>
                                <div className="website-cont">
                                    <a
                                        href={project.web}
                                        target="_blank"
                                        className="project-link"
                                    >
                                        <img
                                            src={WebIcon}
                                            alt="ir al proyecto"
                                            className="git-icon"
                                        />
                                    </a>
                                    <a
                                        href={project.repo}
                                        target="_blank"
                                        className="project-link"
                                    >
                                        <img
                                            src={GitIcon}
                                            alt="ir a repo en GitHub"
                                            className="git-icon"
                                        />
                                    </a>
                                </div>
                            </div>
                            <div className="hover-area">
                                <div className="pic-cont">
                                    <img
                                        src={project.pic}
                                        alt="imagen del proyecto"
                                        className="proj-img"
                                    />
                                    <p className="resume">{project.resume}</p>
                                </div>
                                <div className="card-text">
                                    <div className="descrip-cont">
                                        {project.description}
                                    </div>
                                    <div className="feature-cont">
                                        <img
                                            src={FeatureIcon}
                                            alt="Funcionalidades"
                                            className="listproject-icon"
                                        />{" "}
                                        {project.features}
                                    </div>{" "}
                                </div>
                            </div>
                            <div className="techs-cont">
                                {project.techs &&
                                    project.techs.map((tech, index) => (
                                        <img
                                            key={index}
                                            src={techsIcons[tech]}
                                            alt={tech}
                                            className="tech-icon"
                                        />
                                    ))}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            <h4 className="scroll-p">Desliza para ver más 👉🏼</h4>
        </>
    );
};

export default ListProjects;
