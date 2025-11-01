import { Routes, Route } from "react-router-dom";
import {Layout} from "./components/Layout/Layout.tsx";
import {RouteGuard} from "./components/RouteGuard.tsx";
import {Home} from "./components/Home.tsx";
import {TrucksInside} from "./components/Trucks/TrucksInside.tsx";
import {Ships} from "./components/Ship/Ship.tsx";
import {WarehouseInfo} from "./components/Warehouse/WarehouseInfo.tsx";
import {WarehousesInfo} from "./components/Warehouse/WarehousesInfo.tsx";
import {AppointmentActions} from "./components/Appointment/Appointment.tsx";
import {CheckShipmentAndPurchaseOrderMatchForm} from "./components/ShipmentOrder/ShipmentOrder.tsx";

export function AppRoutes() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<RouteGuard><Home /></RouteGuard>} />
                <Route path="/trucks" element={<TrucksInside />} />
                <Route path="/ships" element={<Ships />} />
                <Route path="/warehouses" element={<WarehousesInfo />} />
                <Route path="/warehouses/:warehouseNumber" element={<WarehouseInfo />} />
                <Route path="/appointment" element={<AppointmentActions />} />
                <Route path="/shipmentorder" element={<CheckShipmentAndPurchaseOrderMatchForm />} />
            </Route>
        </Routes>
    );
}