
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getWarehouse } from "../../services/warehouseService.ts";
import { Paper, Typography, Box, CircularProgress } from "@mui/material";
import Grid from '@mui/material/Grid2';
import { Pdt } from "../../model/Pdt.ts";
export function WarehouseInfo() {
    const { warehouseNumber } = useParams<{ warehouseNumber: string }>();

    const { isLoading, isError, data: warehouse } = useQuery({
        queryKey: ['warehouse', warehouseNumber],
        queryFn: () => getWarehouse(Number(warehouseNumber)),
        enabled: !!warehouseNumber, // This mean the query will not run until warehouseNumber has a truthy value (not  null, undefined, 0)
    });

    if (isLoading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
                <CircularProgress />
            </Box>
        );
    }

    if (isError || !warehouse) {
        return <div>Warehouse could not be loaded</div>;
    }

    return (
        <Box sx={{ flexGrow: 1, padding: 2 }}>
            <Typography variant="h4" align="center" gutterBottom>
                Warehouse Information
            </Typography>
            <Typography variant="h6" align="center">
                Warehouse Number: {warehouse.warehouseNumber}
            </Typography>
            <Typography variant="body1">
                <strong>Quantity:</strong> {warehouse.quantity} tons
            </Typography>
            <Typography variant="body1">
                <strong>Occupancy:</strong> {warehouse.occupancy}%
            </Typography>
            <Typography variant="body1">
                <strong>Material Description:</strong> {warehouse.materialDescription}
            </Typography>
            <Typography variant="body1">
                <strong>Seller Name:</strong> {warehouse.sellerName}
            </Typography>

            <Box sx={{ marginY: 8 }} />

            <Typography variant="h5" align="center" gutterBottom>
                PDT Information
            </Typography>

            <Box sx={{ marginBottom: 4 }} />

            <Grid container spacing={3}>
                {warehouse.pdtList.map((pdt: Pdt, index: number) => (
                    <Grid
                        size={4}
                        columns={{ xs: 4, sm: 8, md: 12 }}
                        key={index}
                    >
                        <Paper elevation={3} sx={{ padding: 2, borderRadius: 2 }}>
                            <Typography variant="h6" gutterBottom>
                                Date: {new Date(pdt.timeOfDelivery).toLocaleString()}
                            </Typography>
                            <Typography variant="body1">
                                <strong>Amount Delivered:</strong> {pdt.amountOfTonsDelivered} tons
                            </Typography>
                        </Paper>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}
