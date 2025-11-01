import axios from 'axios';
import { ShipmentOrder } from '../model/ShipmentOrder.ts';

const API_BASE_URL = 'http://localhost:8090/api';

const endpoints = {
    finished: '/pos/finished',
    outstandingIOS: '/ios/outstanding',
    outstandingBOS: '/bos/outstanding',
    toLoadPOS: '/to-load-pos/outstanding',
};

async function fetchShipmentOrders(endpoint: string): Promise<ShipmentOrder[]> {
    const {data: shipmentOrders} = await axios.get<ShipmentOrder[]>(`${API_BASE_URL}${endpoint}`);
    return shipmentOrders;
}

export async function getPOSFinished() {
    return fetchShipmentOrders(endpoints.finished);
}

export async function getIOSOutstanding() {
    return fetchShipmentOrders(endpoints.outstandingIOS);
}

export async function getBOSOutstanding() {
    return fetchShipmentOrders(endpoints.outstandingBOS);
}

export async function getPOSToLoad() {
    return fetchShipmentOrders(endpoints.toLoadPOS);
}
