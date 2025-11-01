import axios from "axios";
import { Warehouse } from "../model/Warehouse.ts";

const URL = `http://localhost:8090/api/warehouses`;

export async function getWarehouses() {
    const { data: warehouses } = await axios.get<Warehouse[]>(URL);
    return warehouses;
}