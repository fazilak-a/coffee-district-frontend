
    import type {Machine} from "./Machine.ts";



    export function buildMachineSpecs(machine: Machine) {
        return [
            { label: "Dimensions", value: machine.dimensions },
            { label: "Capacity", value: `${machine.capacityLiters} L` },
            { label: "Voltage", value: machine.voltage === 0 ? "Manual (no power)" : `${machine.voltage}V` },
            { label: "Color", value: machine.color },
            { label: "Warranty", value: `${machine.warrantyMonths} months` },
        ];
    }

