import api from "./api";

export async function getAllProducts(page: number = 0, size: number = 8) {
    const response = await api.get(`/products?page=${page}&size=${size}`);
    return response.data;
}

export async function getAllCoffees(page: number = 0, size: number = 8) {
    const response = await api.get(`/coffees?page=${page}&size=${size}`);
    return response.data;
}

export async function getAllCookies(page: number = 0, size: number = 8) {
    const response = await api.get(`/cookies?page=${page}&size=${size}`);
    return response.data;
}

export async function getAllMachines(page: number = 0, size: number = 8) {
    const response = await api.get(`/machines?page=${page}&size=${size}`);
    return response.data;
}

export async function getCoffeeBySlug(slug: string) {
    const response = await api.get(`/coffees/${slug}`);
    return response.data;
}

export async function getCookieBySlug(slug: string) {
    const response = await api.get(`/cookies/${slug}`);
    return response.data;
}

export async function getMachineBySlug(slug: string) {
    const response = await api.get(`/machines/${slug}`);
    return response.data;
}


export async function getCoffeeByCountry(page: number = 0, size = 8) {
    const response = await api.get(`/country?page=${page}&size=${size}`);
    return response.data;
}

export async function getAllProductsByCountry(page: number = 0, size: number = 8) {
    const response = await api.get(`/products?&country?page=${page}&size=${size}`);
    return response.data;
}

