import axios from "axios";

const URL = `http://localhost:8090/api/material-descriptions`;

export async function getAllMaterialDescriptions() {
    return await axios.get<string[]>(URL);
}