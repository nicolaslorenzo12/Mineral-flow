
import { useState } from "react";
import { Box, Typography, Paper } from "@mui/material";
import { CheckArrivalForm } from "./CheckArrivalForm";
import { CreateAppointmentForm } from "./CreateAppointmentForm.tsx";
import { TruckInside } from "../../model/TruckInside.ts";
import {AppointmentCreated} from "../../model/AppointmentCreated.ts";

export function AppointmentActions() {
    const [selectedAction, setSelectedAction] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);
    const [truckInfo, setTruckInfo] = useState<TruckInside | null>(null);
    const [appointmentInfo, setAppointmentInfo] = useState<AppointmentCreated | null>(null);
    const [activeButton, setActiveButton] = useState<"check-arrival" | "make-appointment" | null>(null);



    const handleCheckArrivalClick = () => {
        setSelectedAction("check-arrival");
        setMessage(null);
        setTruckInfo(null);
        setActiveButton("check-arrival");
    };

    const handleMakeAppointmentClick = () => {
        setSelectedAction("make-appointment");
        setMessage(null);
        setAppointmentInfo(null);
        setActiveButton("make-appointment");
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 4 }}>
            <Box sx={{ display: 'flex', gap: 4 }}>
                <Paper
                    elevation={3}
                    onClick={handleCheckArrivalClick}
                    sx={{
                        padding: 3,
                        width: 200,
                        textAlign: 'center',
                        cursor: 'pointer',
                        borderRadius: 2,
                        border: `2px solid #00BFA5`,
                        backgroundColor: activeButton === "check-arrival" ? '#1DE9B6' : '#2E2E2E',
                        '&:hover': {
                            backgroundColor: '#1DE9B6',
                        },
                    }}
                >
                    <Typography variant="h6" color="#FFFFFF">
                        Check Arrival
                    </Typography>
                </Paper>

                <Paper
                    elevation={3}
                    onClick={handleMakeAppointmentClick}
                    sx={{
                        padding: 3,
                        width: 200,
                        textAlign: 'center',
                        cursor: 'pointer',
                        borderRadius: 2,
                        border: `2px solid #00BFA5`,
                        backgroundColor: activeButton === "make-appointment" ? '#00BFA5' : '#2E2E2E',
                        '&:hover': {
                            backgroundColor: '#00BFA5',
                        },

                    }}
                >
                    <Typography variant="h6" color="#FFFFFF">
                        Make Appointment
                    </Typography>
                </Paper>
            </Box>

            {selectedAction === "check-arrival" && (
                <>
                    <CheckArrivalForm setMessage={setMessage} setTruckInfo={setTruckInfo} />

                    {message && (
                        <Typography variant="h5" sx={{ marginTop: 4, color: message.includes("successfully") ? "green" : "red" }}>
                            {message}
                        </Typography>
                    )}
                    {truckInfo && (
                        <Box sx={{ marginTop: 4 }}>
                            <Typography variant="h6" color="#FFFFFF">Appointment Information:</Typography>
                            <Typography variant="body1" color="#FFFFFF">Warehouse Number: {truckInfo.warehouseNumber}</Typography>
                            <Typography variant="body1" color="#FFFFFF">Seller Name: {truckInfo.sellerName}</Typography>
                            <Typography variant="body1" color="#FFFFFF">License Plate Number: {truckInfo.licensePlateNumber}</Typography>
                            <Typography variant="body1" color="#FFFFFF">Arrival Time: {new Date(truckInfo.arrivalTime).toLocaleString()}</Typography>
                            <Typography variant="body1" color="#FFFFFF">Truck Status: {truckInfo.truckStatus}</Typography>
                            <Typography variant="body1" color="#FFFFFF">Material Description: {truckInfo.materialDescription}</Typography>
                        </Box>
                    )}
                </>
            )}

            {selectedAction === "make-appointment" && (
                <>
                    <CreateAppointmentForm setMessage={setMessage} setAppointmentInfo={setAppointmentInfo} />
                    {message && (
                        <Typography variant="h5" sx={{ marginTop: 4, color: message.includes("successfully") ? "green" : "red" }}>
                            {message}
                        </Typography>
                    )}
                    {appointmentInfo && (
                        <Box sx={{ marginTop: 4 }}>
                            <Typography variant="h6" color="#FFFFFF">Appointment Details:</Typography>
                            <Typography variant="body1" color="#FFFFFF">Warehouse Number: {appointmentInfo.warehouseNumber}</Typography>
                            <Typography variant="body1" color="#FFFFFF">Seller Name: {appointmentInfo.sellerName}</Typography>
                            <Typography variant="body1" color="#FFFFFF">License Plate Number: {appointmentInfo.licensePlateNumber}</Typography>
                            <Typography variant="body1" color="#FFFFFF">Appointment Time: {new Date(appointmentInfo.appointmentTime).toLocaleString()}</Typography>
                        </Box>
                    )}
                </>
            )}

        </Box>
    );
}
