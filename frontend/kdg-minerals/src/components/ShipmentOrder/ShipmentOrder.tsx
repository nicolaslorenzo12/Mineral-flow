
import { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
import { useMutation, useQuery } from "@tanstack/react-query";
import { checkShipmentAndPurchaseOrderMatch } from "../../services/checkShipmentAndPurchaseOrderMatch.ts";
import { getShipmentOrder } from "../../services/getShipmentOrder.ts";
import { ShipmentOrder } from "../../model/ShipmentOrder.ts";

export function CheckShipmentAndPurchaseOrderMatchForm() {
    const [uuid, setUuid] = useState<string>('');
    const [message, setMessage] = useState<string>('');
    const [isProcessing, setIsProcessing] = useState<boolean>(false);
    const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
    const [shouldFetch, setShouldFetch] = useState<boolean>(false);

    const { mutate: submitMatch } = useMutation({
        mutationFn: (uuid: string) => checkShipmentAndPurchaseOrderMatch(uuid),
        onSuccess: () => {
            setIsProcessing(true);
            setShouldFetch(true);
        },
        onError: () => {
            setMessage("Shipment order does not exist or it is already ongoing");
            setIsProcessing(false);
        },
    });

    const { data, isLoading, isError } = useQuery<ShipmentOrder, Error>({
        queryKey: ['shipmentOrder', uuid],
        queryFn: () => getShipmentOrder(uuid),
        enabled: shouldFetch,
    });


    if (data && !isLoading && !isError && isProcessing) {
        if (data.shipmentStatus === "ARRIVED") {
            setMessage("Shipment order has begun!");
        }
        setIsProcessing(false);
        setShouldFetch(false);
    }

    const handleFormSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (uuid) {
            setMessage('');
            setIsProcessing(true);
            setHasSubmitted(true);
            submitMatch(uuid);
        }
    };

    const handleUuidChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUuid(e.target.value);
        setMessage('');
        setIsProcessing(false);
        setShouldFetch(false);
        setHasSubmitted(false);
    };


    const showMessage = hasSubmitted && message !== '';

    return (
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
                    label="Shipment Order and Purchase Order UUID"
                    variant="outlined"
                    value={uuid}
                    onChange={handleUuidChange}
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
                <Button type="submit" variant="contained" color="primary" disabled={isProcessing || isLoading}>
                    Submit
                </Button>
            </form>

            <Box sx={{ marginTop: 2 }}>
                {isLoading ? "Loading..." : showMessage && (
                    <Typography sx={{ color: message.includes("does not exist") ? "red" : "green" }}>
                        {message}
                    </Typography>
                )}
                {isError && <Typography color="red">Error ocurred when trying to locate shipment order.</Typography>}
            </Box>
        </Box>
    );
}
