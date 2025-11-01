import axios from "axios";
import {Appointment} from "../model/Appointment.ts";

const BASE_URL = `http://localhost:8090/api/material-truck-appointment`;

export async function createAppointment(appointmentData: Appointment) {
    const { data } = await axios.post(BASE_URL, appointmentData, {
        headers: {
            'Content-Type': 'application/json'
        }
    });
    return data;
}