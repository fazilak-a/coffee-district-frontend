
    import type { Cookie } from "../models/Cookie";



    export function buildCookieSpecs(cookie: Cookie) {
        return [
            { label: "Main Flavour", value: cookie.mainFlavour },
            { label: "Qty Per Packet", value: String(cookie.quantityPerPacket) },
            { label: "Allergens", value: cookie.allergens },

        ];
    }


