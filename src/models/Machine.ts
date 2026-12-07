

    import type { Product } from "./Product";



    export interface Machine extends Product {

        dimensions: string;
        capacityLiters: number;
        voltage: number;
        color: string;
        warrantyMonths: number;
    }