
    import type { Product } from "./Product";



    export interface Cookie extends Product {

        mainFlavour: string;
        quantityPerPacket: number;
        allergens: string

    }
