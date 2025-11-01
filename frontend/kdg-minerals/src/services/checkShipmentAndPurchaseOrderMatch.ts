import axios from "axios";

export async function checkShipmentAndPurchaseOrderMatch(shipmentOrderUUID: string) {
    const BUNKER_URL = `http://localhost:8090/api/match-shipment-and-purchase-order/purchase-order/${shipmentOrderUUID}`;

        await axios.post(BUNKER_URL, null, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
}
