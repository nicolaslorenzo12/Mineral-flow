import axios from "axios";

const BASE_URL = `http://localhost:8090/api/warehouse/`;
export async function getWarehouse(warehouseNumber: number) {
    const { data } = await axios.get(`${BASE_URL}${warehouseNumber}`);
    return data;
}