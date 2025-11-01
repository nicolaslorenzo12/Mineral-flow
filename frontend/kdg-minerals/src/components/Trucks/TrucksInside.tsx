

import { useQuery } from "@tanstack/react-query";
import { getTrucksThatAreInside } from "../../services/trucksInsideService.ts";
import { Box, Paper, Typography } from "@mui/material";

export function TrucksInside() {
    const { isLoading, isError, data: trucksInside } = useQuery({
        queryKey: ['trucksInside'],
        queryFn: getTrucksThatAreInside,
    });

    if (isLoading) {
        return <div>Loading trucks...</div>;
    }

    if (isError || typeof trucksInside === "undefined") {
        return <div>Trucks could not be loaded</div>;
    }

    return (
        <Box
            sx={{
                backgroundColor: '#2a2a2a',
                color: '#fff',
                width: { xs: '90%', sm: '400px' },
                border: '15px solid #4a90e2',
                borderRadius: '8px',
                padding: '20px',
                margin: '20px auto',
                boxShadow: '0 4px 10px rgba(0, 0, 0, 0.5)',
            }}
        >
            <Typography variant="h5" sx={{ textAlign: 'center', marginBottom: '15px', color: '#4a90e2' }}>
                {trucksInside.length} Truck(s) Inside
            </Typography>

            {trucksInside.map(({ warehouseNumber, sellerName, licensePlateNumber, arrivalTime, truckStatus, materialDescription }) => (
                <Paper
                    key={licensePlateNumber}
                    sx={{
                        marginBottom: '15px',
                        padding: '10px',
                        borderBottom: '1px solid #444',
                        backgroundColor: 'transparent',
                    }}
                >

                    <Typography variant="h6" sx={{ margin: '5px 0', color: '#fff' }}>
                        Warehouse Number: {warehouseNumber}
                    </Typography>

                    <Typography variant="h6" sx={{ margin: '5px 0', color: '#fff' }}>
                        Seller: {sellerName}
                    </Typography>

                    <Typography variant="h6" sx={{ margin: '5px 0', color: '#fff' }}>
                        Truck License: {licensePlateNumber}
                    </Typography>
                    <Typography sx={{ margin: '5px 0', fontSize: '14px', color: '#fff' }}>
                        Arrival Time: {new Date(arrivalTime).toLocaleString()}
                    </Typography>
                    <Typography sx={{ margin: '5px 0', fontSize: '14px', color: '#fff' }}>
                        Status: {truckStatus}
                    </Typography>
                    <Typography sx={{ margin: '5px 0', fontSize: '14px', color: '#fff' }}>
                        Material: {materialDescription}
                    </Typography>
                </Paper>
            ))}
        </Box>
    );
}
