/**
 * Precios de la calculadora "Cotiza tu servicio".
 *
 * - Paso 01 (manicura): `manicureTypes`.
 * - Paso 02 (sistema): se toma de `services.ts`.
 * - Paso 03 (extras): `extras`.
 *
 * Los valores con `isExample: true` son provisionales y se muestran con la etiqueta "Ejemplo".
 * Los extras y la manicura con exfoliación vienen de la calculadora actual de Mually Nails.
 */

export type ManicureType = {
  id: string;
  name: string;
  price: number;
  isExample?: boolean;
};

export const manicureTypes: ManicureType[] = [
  { id: "basica", name: "Básica", price: 6, isExample: true },
  { id: "con-exfoliacion", name: "Con exfoliación", price: 8 },
];

export type Extra =
  | {
      /** Se marca o se desmarca (un solo cobro). */
      kind: "toggle";
      id: string;
      name: string;
      price: number;
      unit: string;
      isExample?: boolean;
    }
  | {
      /** Se indica una cantidad (uñas, piezas, unidades…). */
      kind: "quantity";
      id: string;
      name: string;
      price: number;
      unit: string;
      /** Cantidad máxima permitida. */
      max: number;
      isExample?: boolean;
    };

export const extras: Extra[] = [
  { kind: "toggle", id: "retiro", name: "Retiro", price: 3.5, unit: "por servicio" },
  { kind: "quantity", id: "diseno", name: "Diseño", price: 1, unit: "por uña", max: 10 },
  { kind: "quantity", id: "piedreria", name: "Piedrería", price: 0.2, unit: "por pieza", max: 200 },
  { kind: "quantity", id: "sticker", name: "Sticker", price: 0.25, unit: "por unidad", max: 100 },
  { kind: "quantity", id: "french", name: "French", price: 0.2, unit: "por uña", max: 10 },
  { kind: "quantity", id: "ojo-de-gato", name: "Ojo de gato", price: 0.2, unit: "por uña", max: 10 },
  { kind: "toggle", id: "largo", name: "Largo superior a 4", price: 3, unit: "por set" },
];
