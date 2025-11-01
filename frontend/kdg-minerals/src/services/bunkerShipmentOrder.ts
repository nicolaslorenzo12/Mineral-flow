import axios from "axios";

export async function bunkerShipmentOrder(vesselNumber: string) {
    const BUNKER_URL = `http://localhost:8090/api/refuel/shipment-order/${vesselNumber}`;

    const { data } = await axios.post(BUNKER_URL, null, {
        headers: {
            'Content-Type': 'application/json'
        }
    });
    return data;
}
