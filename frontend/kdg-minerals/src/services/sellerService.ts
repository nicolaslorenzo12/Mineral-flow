import axios from "axios";

const URL = `http://localhost:8090/api/seller-names`;

export async function getAllSellerNames() {
    return await axios.get<string[]>(URL);
}