import React from "react";
import WebAudit from "../images/web-audit.png";
import WebDesign from "../images/web-design.png";
import WebRedesign from "../images/web-redesign.png";
import WebMaintenance from "../images/web-maintenance.png";
import "../styles/services-icon.css";

const ServicesIcon = () => {
    return (
        <div className="services-contain">
            {/* Tarjeta 1 */}
            <div className="service-item">
                <div className="service-inner">
                    <div className="service-front">
                        <img
                            src={WebAudit}
                            alt="web audit"
                            className="service-img"
                        />
                        <h3>Diagnóstico Exprés</h3>
                    </div>
                    <div className="service-back">
                        <p>
                            Diagnóstico de tu web para identificar áreas de
                            mejora y optimización. Al final del análisis,
                            recibirás un informe con recomendaciones para
                            mejorar la experiencia de usuario y aumentar tus
                            clientes.
                        </p>
                    </div>
                </div>
            </div>
            {/* Tarjeta 2 */}
            <div className="service-item">
                <div className="service-inner">
                    <div className="service-front">
                        <img
                            src={WebDesign}
                            alt="web design"
                            className="service-img"
                        />
                        <h3>Diseño desde cero</h3>
                    </div>
                    <div className="service-back">
                        <p>
                            Diseño y desarrollo de tu web desde cero, adaptada a
                            tus necesidades, las de tu negocio y las de tus
                            clientes. Consigue una web atractiva que mejore tus
                            servicios y te acerque más a tus clientes.
                        </p>
                    </div>
                </div>
            </div>

            {/* Tarjeta 3 */}
            <div className="service-item">
                <div className="service-inner">
                    <div className="service-front">
                        <img
                            src={WebRedesign}
                            alt="web redesign"
                            className="service-img"
                        />
                        <h3>Diagnóstico y Rediseño</h3>
                    </div>
                    <div className="service-back">
                        <p>
                            Servicio <strong>recomendado</strong>: incluye
                            auditoria de tu web para detectar qué necesita
                            mejorar, rediseño y optimización para actualizarla y
                            mejorar la experiencia de usuario y revisión SEO
                            para mejorar tu posicionamiento en buscadores,
                            utilizando para ello herramientas públicas sin coste
                            para ti.
                        </p>
                    </div>
                </div>
            </div>

            {/* Tarjeta 4 */}
            <div className="service-item">
                <div className="service-inner">
                    <div className="service-front">
                        <img
                            src={WebMaintenance}
                            alt="web maintenance"
                            className="service-img"
                        />
                        <h3>Mantenimiento y Optimización</h3>
                    </div>
                    <div className="service-back">
                        <p>
                            Si ya tienes tu web, me encargo de su cuidado
                            continuo: actualizaciones, pequeños ajustes, copias
                            de seguridad periódicas, tests de mejora de
                            conversión y revisiones para que tu web esté siempre
                            actualizada y funcione a la perfección.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServicesIcon;
