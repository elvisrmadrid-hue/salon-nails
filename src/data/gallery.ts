import type { StaticImageData } from "next/image";
import frenchVerde from "@/assets/images/trabajo-french-verde.jpg";
import ojoDeGato from "@/assets/images/trabajo-ojo-de-gato.jpg";
import cromado from "@/assets/images/galeria-cromado.jpg";
import floral from "@/assets/images/galeria-floral.jpg";
import nudeFlores from "@/assets/images/galeria-nude-flores.jpg";
import carey from "@/assets/images/galeria-carey.jpg";
import love from "@/assets/images/galeria-love.jpg";
import animalPrint from "@/assets/images/galeria-animal-print.jpg";

export type GalleryItem = {
  src: StaticImageData;
  alt: string;
  title: string;
  style: string;
  /** true = foto de muestra (Unsplash), pendiente de cambiar por un trabajo real. */
  isExample: boolean;
};

// Las dos primeras son trabajos reales de Mually Nails. El resto son fotos de muestra
// (Unsplash) hasta tener más fotos propias: cámbialas y marca `isExample: false`.
export const gallery: GalleryItem[] = [
  {
    src: ojoDeGato,
    title: "Ojo de gato",
    style: "Almendra · Efecto magnético",
    alt: "Manos con uñas almendra en efecto ojo de gato color bronce",
    isExample: false,
  },
  {
    src: frenchVerde,
    title: "French en una uña",
    style: "Almendra · Verde pistacho",
    alt: "Uñas almendra en verde pistacho con una uña en francés verde sobre base nude",
    isExample: false,
  },
  { src: floral, title: "Flores delicadas", style: "Almendra · Pastel", alt: "Uñas color rosa pálido con pequeñas flores pintadas a mano", isExample: true },
  { src: cromado, title: "Efecto cromado", style: "Stiletto · Espejo", alt: "Uñas stiletto con efecto cromado plateado y detalles en relieve", isExample: true },
  { src: nudeFlores, title: "Nude natural", style: "Almendra · Nude", alt: "Mano con uñas nude sosteniendo flores", isExample: true },
  { src: love, title: "Mensaje de amor", style: "Almendra · Rojo", alt: "Uñas rojas con la palabra love escrita a mano", isExample: true },
  { src: carey, title: "Carey y negro", style: "Corta · Brillo", alt: "Uñas con diseño de carey y negro", isExample: true },
  { src: animalPrint, title: "Animal print", style: "Almendra · Mixto", alt: "Uñas con diseños de leopardo y hojas", isExample: true },
];
