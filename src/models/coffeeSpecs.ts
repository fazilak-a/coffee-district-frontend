import type { Coffee } from "../models/Coffee";



    export function buildCoffeeSpecs(coffee: Coffee) {
        return [
            { label: "Region", value: coffee.region },
            { label: "Aroma", value: coffee.aroma },
            { label: "Body", value: coffee.body },
            { label: "Weight", value: `${coffee.weightPerBag}g` },
            { label: "Decaffeinated", value: coffee.caffeine ? "No" : "Yes" },
        ];
    }