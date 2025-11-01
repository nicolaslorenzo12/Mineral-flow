import {Pdt} from "./Pdt.ts";

export interface Warehouse{
    warehouseNumber: number;
    quantity : number;
    occupancy : number;
    materialDescription : string;
    sellerName : string;
    pdtList: Pdt[];
}