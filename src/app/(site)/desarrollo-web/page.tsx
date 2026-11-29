import { Metadata } from "next";
import DesarrolloWebContent from "./DesarrolloWebContent";


export const metadata: Metadata = {
    title: "Desarrollo Web Profesional para Empresas | TuMarca.ar",
    description: "Diseñamos y desarrollamos sitios web rápidos, modernos y orientados a convertir visitas en clientes. Desarrollo web personalizado con SEO y automatización.",
};

export default function DesarrolloWebPage() {
    return <DesarrolloWebContent />;
}