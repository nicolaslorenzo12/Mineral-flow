
import { useState } from "react";
import { Box, Button, TextField, Typography, MenuItem, Select, InputLabel, FormControl, CircularProgress } from "@mui/material";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AppointmentCreated } from "../../model/AppointmentCreated";
import { Appointment } from "../../model/Appointment";
import { createAppointment } from "../../services/createAppointment";
import { getAllSellerNames } from "../../services/sellerService.ts";
import { getAllMaterialDescriptions } from "../../services/materialService.ts";

interface CreateAppointmentFormProps {
    setMessage: (message: string | null) => void;
    setAppointmentInfo: (appointmentInfo: AppointmentCreated | null) => void;
}

export function CreateAppointmentForm({ setMessage, setAppointmentInfo }: CreateAppointmentFormProps) {
    const [sellerName, setSellerName] = useState<string>("");
    const [day, setDay] = useState<Date | null>(null);
    const [appointmentTime, setAppointmentTime] = useState<string>("");
    const [materialDescription, setMaterialDescription] = useState<string>("");
    const [licensePlateNumber, setLicensePlateNumber] = useState<string>("");

    const timeOptions = Array.from({ length: 24 }, (_, i) => {
        const hour = String(i).padStart(2, '0');
        return `${hour}:00`;
    });

    const { isLoading: loadingSellers, data: sellerNames } = useQuery({
        queryKey: ['sellerNames'],
        queryFn: getAllSellerNames,
    });

    const { isLoading: loadingMaterials, data: materialDescriptions } = useQuery({
        queryKey: ['materialDescriptions'],
        queryFn: getAllMaterialDescriptions,
    });

    const { mutate, isError, status } = useMutation<AppointmentCreated, Error, Appointment>({
        mutationFn: createAppointment,
        onSuccess: (data) => {
            setMessage("Appointment created successfully!");
            setAppointmentInfo(data);
        }
    });

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();

        if (!day || !appointmentTime) {
            setMessage("Please provide both the date and time for the appointment.");
            return;
        }

        const [hours, minutes] = appointmentTime.split(":").map(Number);
        const appointmentDate = new Date(day);
        appointmentDate.setHours(hours + 1); // Weird
        appointmentDate.setMinutes(minutes);

        const appointmentData: Appointment = {
            sellerName,
            materialDescription,
            licensePlateNumber,
            appointmentTime: appointmentDate,
        };

        mutate(appointmentData);
    };

    return (
        <>
            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{
                    backgroundColor: '#2a2a2a',
                    color: '#fff',
                    padding: '20px',
                    margin: '20px auto',
                    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.5)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2
                }}
            >
                <Typography variant="h5" color="#FFFFFF">Create Appointment</Typography>

                <FormControl fullWidth>
                    <InputLabel
                        sx={{
                            color: "#FFFFFF",
                            '&.Mui-focused': {
                                color: '#00BFA5',
                                transform: 'translate(14px, -12px) scale(0.75)',
                                backgroundColor: 'black',
                            },
                            '&:hover': {
                                color: '#00BFA5',
                            },
                        }}
                    >
                        Seller Name
                    </InputLabel>
                    <Select
                        variant="outlined"
                        value={sellerName}
                        onChange={(e) => setSellerName(e.target.value)}
                        sx={{
                            color: "#FFFFFF",
                            '.MuiOutlinedInput-notchedOutline': {
                                borderColor: '#00BFA5',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#64FFDA',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#00BFA5',
                            },
                            '& .MuiSelect-icon': {
                                color: '#FFFFFF',
                            },
                        }}
                    >
                        {loadingSellers ? (
                            <MenuItem disabled>Loading...</MenuItem>
                        ) : (
                            sellerNames?.data.map((name: string) => (
                                <MenuItem key={name} value={name}>
                                    {name}
                                </MenuItem>
                            ))
                        )}
                    </Select>
                </FormControl>

                <FormControl fullWidth>
                    <InputLabel sx={{ color: "#FFFFFF", '&.Mui-focused': {
                            color: '#00BFA5',
                            transform: 'translate(14px, -12px) scale(0.75)',
                            backgroundColor: 'black',
                        }, }}>Material Description</InputLabel>
                    <Select
                        variant="outlined"
                        value={materialDescription}
                        onChange={(e) => setMaterialDescription(e.target.value)}
                        sx={{
                            color: "#FFFFFF",
                            '.MuiOutlinedInput-notchedOutline': {
                                borderColor: '#00BFA5',
                            },
                            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#64FFDA',
                            },
                            '&:hover .MuiOutlinedInput-notchedOutline': {
                                borderColor: '#00BFA5',
                            },
                        }}
                    >
                        {loadingMaterials ? (
                            <MenuItem disabled>Loading...</MenuItem>
                        ) : (
                            materialDescriptions?.data.map((description: string) => (
                                <MenuItem key={description} value={description}>
                                    {description}
                                </MenuItem>
                            ))
                        )}
                    </Select>
                </FormControl>

                <TextField
                    label="Day"
                    focused
                    type="date"
                    variant="outlined"
                    value={day ? day.toISOString().split('T')[0] : ''}
                    onChange={(e) => setDay(e.target.value ? new Date(e.target.value) : null)}
                    required
                    sx={{
                        input: { color: "#FFFFFF" },
                        '& .MuiOutlinedInput-root': {
                            '& fieldset': { borderColor: '#00BFA5' },
                            '&:hover fieldset': { borderColor: '#1DE9B6' },
                            '&.Mui-focused fieldset': { borderColor: '#64FFDA' },
                        },
                        '& .MuiInputLabel-root': { color: '#FFFFFF' },
                        '& .MuiInputLabel-root.Mui-focused': { color: '#64FFDA' },
                    }}
                />

                <TextField
                    label="Appointment Time"
                    select
                    value={appointmentTime}
                    onChange={(e) => setAppointmentTime(e.target.value)}
                    required
                    sx={{
                        input: { color: "#FFFFFF" },
                        '& .MuiOutlinedInput-root': {
                            '&:hover fieldset': { borderColor: '#1DE9B6' },
                            '&.Mui-focused fieldset': { borderColor: '#64FFDA' },
                        },
                        '& .MuiInputLabel-root': { color: '#FFFFFF' },
                        '& .MuiInputLabel-root.Mui-focused': { color: '#64FFDA' },
                        '& .MuiSelect-select': {
                            color: "#FFFFFF",
                        },
                        '.MuiOutlinedInput-notchedOutline': {
                            borderColor: '#00BFA5',
                        },
                    }}
                >
                    {timeOptions.map((time) => (
                        <MenuItem key={time} value={time}>
                            {time}
                        </MenuItem>
                    ))}
                </TextField>

                <TextField
                    label="License Plate Number"
                    variant="outlined"
                    value={licensePlateNumber}
                    onChange={(e) => setLicensePlateNumber(e.target.value)}
                    required
                    sx={{
                        input: { color: "#FFFFFF" },
                        '& .MuiOutlinedInput-root': {
                            '& fieldset': { borderColor: '#00BFA5' },
                            '&:hover fieldset': { borderColor: '#1DE9B6' },
                            '&.Mui-focused fieldset': { borderColor: '#64FFDA' },
                        },
                        '& .MuiInputLabel-root': { color: '#FFFFFF' },
                        '& .MuiInputLabel-root.Mui-focused': { color: '#64FFDA' },
                    }}
                />

                {status === 'pending' && <CircularProgress sx={{ marginTop: 2 }} color="inherit" />}

                <Button
                    type="submit"
                    variant="contained"
                    sx={{ backgroundColor: '#00BFA5', color: "#FFFFFF" }}
                    disabled={status === 'pending'}
                >
                    {status === 'pending' ? "Creating..." : "Create Appointment"}
                </Button>
            </Box>

            {isError && (
                <Typography color="error" sx={{ marginTop: 2, textAlign: 'center' }}>
                    An error occurred while trying to create the appointment
                </Typography>
            )}
        </>
    );

}
