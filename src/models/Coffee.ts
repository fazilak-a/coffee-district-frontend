
    import type { Product } from "./Product";


    export interface Coffee extends Product {
        region: string;
        aroma: string;
        body: string;
        weightPerBag: number;
        caffeine: boolean;
    }