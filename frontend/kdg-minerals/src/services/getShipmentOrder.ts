import axios from "axios";
import { ShipmentOrder } from "../model/ShipmentOrder.ts";

const API_BASE_URL = "http://localhost:8090/api/status-shipment-order";

export const getShipmentOrder = async (shipmentOrderUUID: string): Promise<ShipmentOrder> => {

        const response = await axios.get<ShipmentOrder>(`${API_BASE_URL}/${shipmentOrderUUID}`);
        return response.data;
};
