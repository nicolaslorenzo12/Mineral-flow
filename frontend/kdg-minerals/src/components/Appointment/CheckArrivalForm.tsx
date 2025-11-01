

import { useState } from "react";
import { TextField, Button, Box, Typography, CircularProgress } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { checkTruckArrived } from "../../services/checkIfTruckArrivedAtCorrectTime.ts";
import { TruckInside } from "../../model/TruckInside.ts";

interface CheckArrivalFormProps {
    setMessage: (message: string) => void;
    setTruckInfo: (info: TruckInside | null) => void;
}

export function CheckArrivalForm({ setMessage, setTruckInfo }: CheckArrivalFormProps) {
    const [licensePlateNumber, setLicensePlateNumber] = useState<string>('');


    const { mutate, status, isError } = useMutation({
        mutationFn: (licensePlateNumber: string) => checkTruckArrived(licensePlateNumber),
        onSuccess: (response) => {
            setMessage("Arrival successfully checked!");
            setTruckInfo(response);
        },
    });

    const handleFormSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        setTruckInfo(null);
        setMessage('');
        if (licensePlateNumber) {
            mutate(licensePlateNumber);
        }
    };

    return (
        <>
            <Box
                sx={{
                    backgroundColor: '#2a2a2a',
                    color: '#fff',
                    padding: '20px',
                    margin: '20px auto',
                    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.5)',
                }}
            >
                <form onSubmit={handleFormSubmit}>
                    <TextField
                        label="License Plate Number"
                        variant="outlined"
                        value={licensePlateNumber}
                        onChange={(e) => setLicensePlateNumber(e.target.value)}
                        sx={{
                            width: '100%',
                            marginBottom: 2,
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': {
                                    borderColor: '#00BFA5',
                                },
                                '&:hover fieldset': {
                                    borderColor: '#1DE9B6',
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: '#64FFDA',
                                },
                                '& input': {
                                    color: '#FFFFFF',
                                },
                            },
                            '& .MuiInputLabel-root': {
                                color: '#B0BEC5',
                            },
                            '& .MuiInputLabel-root.Mui-focused': {
                                color: '#64FFDA',
                            },
                        }}
                    />
                    <Button type="submit" variant="contained" color="primary" disabled={status === 'pending'}>
                        Submit
                    </Button>
                </form>

                {status === 'pending' && <CircularProgress sx={{ marginTop: 2 }} color="inherit" />}
            </Box>

            {isError && (
                <Typography color="error" sx={{ marginTop: 2 }}>
                    An error occurred when trying to check arrival
                </Typography>
            )}
        </>
    );



}
