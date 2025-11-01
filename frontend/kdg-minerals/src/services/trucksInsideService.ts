import axios from "axios";
import { TruckInside } from "../model/TruckInside.ts";

const URL = `http://localhost:8090/api/trucks-inside`;

export async function getTrucksThatAreInside() {
    const { data: trucksThatAreInside } = await axios.get<TruckInside[]>(URL);
    return trucksThatAreInside;
}