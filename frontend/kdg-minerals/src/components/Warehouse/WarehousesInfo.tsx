
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getWarehouses } from "../../services/warehousesService.ts";
import { Paper, Typography, Box, CircularProgress, TextField } from "@mui/material";
import Grid from '@mui/material/Grid2';
import { Link } from "react-router-dom";

export function WarehousesInfo() {
    const { isLoading, isError, data: warehouses } = useQuery({
        queryKey: ['warehouses'],
        queryFn: getWarehouses,
    });

    const [warehouseFilter, setWarehouseFilter] = useState('');
    const [sellerFilter, setSellerFilter] = useState('');

    const handleWarehouseFilterChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setWarehouseFilter(event.target.value);
        setSellerFilter('');
    };

    const handleSellerFilterChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSellerFilter(event.target.value);
        setWarehouseFilter('');
    };

    const filteredWarehouses = (warehouses || []).filter(warehouse => {

        if (!warehouseFilter && !sellerFilter) return true;


        if (warehouseFilter && warehouse.warehouseNumber.toString().includes(warehouseFilter)) {
            return true;
        }


        if (sellerFilter && warehouse.sellerName.toLowerCase().includes(sellerFilter.toLowerCase())) {
            return true;
        }

        return false;
    });

    if (isLoading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
                <CircularProgress />
            </Box>
        );
    }

    if (isError || typeof warehouses === "undefined") {
        return <div>Warehouses could not be loaded</div>;
    }

    return (
        <Box sx={{ flexGrow: 1, padding: 2 }}>
            <Typography variant="h4" align="center" gutterBottom>
                Warehouses Information
            </Typography>

            <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: 4 }}>
                <TextField
                    label="Filter by Warehouse Number"
                    variant="outlined"
                    value={warehouseFilter}
                    onChange={handleWarehouseFilterChange}
                    sx={{
                        width: '50%',
                        backgroundColor: '#2E2E2E',
                        borderRadius: 1,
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
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
                <TextField
                    label="Filter by Seller Name"
                    variant="outlined"
                    value={sellerFilter}
                    onChange={handleSellerFilterChange}
                    sx={{
                        width: '50%',
                        backgroundColor: '#2E2E2E',
                        borderRadius: 1,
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
            </Box>

            <Grid container spacing={3}>
                {filteredWarehouses.map(({ warehouseNumber, quantity, occupancy, materialDescription, sellerName }) => (
                    <Grid
                        size={4}
                        columns={{ xs: 4, sm: 8, md: 12 }}
                        key={warehouseNumber}
                    >
                        <Link to={`/warehouses/${warehouseNumber}`} style={{ textDecoration: 'none' }}>
                            <Paper elevation={3} sx={{ padding: 2, borderRadius: 2 }}>
                                <Typography variant="h6" gutterBottom>
                                    Warehouse {warehouseNumber}
                                </Typography>
                                <Typography variant="body1">
                                    <strong>Quantity:</strong> {quantity} tons
                                </Typography>
                                <Typography variant="body1">
                                    <strong>Occupancy:</strong> {occupancy}%
                                </Typography>
                                <Typography variant="body1">
                                    <strong>Material:</strong> {materialDescription}
                                </Typography>
                                <Typography variant="body1">
                                    <strong>Seller:</strong> {sellerName}
                                </Typography>
                            </Paper>
                        </Link>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}
