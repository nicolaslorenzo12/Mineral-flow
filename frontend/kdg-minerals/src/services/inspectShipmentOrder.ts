import axios from "axios";

export async function inspectShipmentOrder(vesselNumber: string) {
    const INSPECT_URL = `http://localhost:8090/api/inspect/shipment-order/${vesselNumber}`;

        const { data } = await axios.post(INSPECT_URL, null, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return data;
}
