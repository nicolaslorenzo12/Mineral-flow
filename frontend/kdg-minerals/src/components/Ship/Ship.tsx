
import Grid from '@mui/material/Grid2';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getPOSFinished, getIOSOutstanding, getBOSOutstanding, getPOSToLoad } from '../../services/shipmentOrderOperationsService.ts';
import { inspectShipmentOrder } from '../../services/inspectShipmentOrder.ts';
import { bunkerShipmentOrder } from '../../services/bunkerShipmentOrder.ts';
import { Paper, Typography, Button } from '@mui/material';
import { ShipmentOrder } from '../../model/ShipmentOrder.ts';

const ShipmentCategory = ({
                              title,
                              isLoading,
                              isError,
                              orders,
                              showActionButton,
                              onInspect,
                              onBunker,
                              inspectError,
                              bunkerError,
                          }: {
    title: string;
    isLoading: boolean;
    isError: boolean;
    orders: ShipmentOrder[];
    showActionButton?: boolean;
    onInspect?: (orderUUID: string) => Promise<void>; // The ? mark means that this prop is optional. The component may receive it but it is not required
    onBunker?: (orderUUID: string) => Promise<void>;
    inspectError?: boolean;
    bunkerError?: boolean;
}) => {
    const actionButtonLabel = title === 'ARRIVED' ? 'Inspect' : title === 'INSPECTED' ? 'Bunker' : '';

    return (
        <Grid size={3}>
            <Paper
                elevation={3}
                sx={{
                    padding: 4,
                    borderRadius: 2,
                    backgroundColor: '#2E2E2E',
                    border: `2px solid #00BFA5`,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                }}
            >
                <Typography variant="h5" align="center" color="white">
                    {title}
                </Typography>
                <Grid container spacing={1} sx={{ marginTop: 2 }}>
                    {isLoading ? (
                        <Typography color="white">Loading...</Typography>
                    ) : isError ? (
                        <Typography color="red">Error fetching data</Typography>
                    ) : (
                        orders.map((order) => (
                            <Grid size={12} key={order.vesselNumber}>
                                <Paper
                                    sx={{
                                        padding: 2,
                                        borderRadius: 2,
                                        backgroundColor: '#00BFA5',
                                        color: 'white',
                                        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
                                        marginBottom: 2,
                                        transition: 'transform 0.2s',
                                        '&:hover': {
                                            transform: 'scale(1.05)',
                                        },
                                    }}
                                >
                                    <Typography variant="body2">
                                        <strong>Vessel Number:</strong> {order.vesselNumber}
                                    </Typography>
                                    <Typography variant="body2">
                                        <strong>Status:</strong> {order.shipmentStatus}
                                    </Typography>
                                    <Typography variant="body2">
                                        <strong>Arrival Date:</strong> {order.arrivalDate}
                                    </Typography>

                                    {inspectError && actionButtonLabel === 'Inspect' && (
                                        <Typography color="red">Error inspecting order</Typography>
                                    )}
                                    {bunkerError && actionButtonLabel === 'Bunker' && (
                                        <Typography color="red">Error bunkering order</Typography>
                                    )}

                                    {showActionButton && actionButtonLabel && (
                                        <Button
                                            variant="contained"
                                            sx={{
                                                marginTop: 2,
                                                backgroundColor: '#FF9800',
                                                color: 'white',
                                                '&:hover': {
                                                    backgroundColor: '#FF5722',
                                                },
                                            }}
                                            onClick={() => {
                                                if (actionButtonLabel === 'Inspect' && onInspect) {
                                                    onInspect(order.vesselNumber);
                                                } else if (actionButtonLabel === 'Bunker' && onBunker) {
                                                    onBunker(order.vesselNumber);
                                                }
                                            }}
                                        >
                                            {actionButtonLabel}
                                        </Button>
                                    )}
                                </Paper>
                            </Grid>
                        ))
                    )}
                </Grid>
            </Paper>
        </Grid>
    );
};

export function Ships() {
    const queryClient = useQueryClient();

    // Fetch data for ARRIVED
    const { isLoading: isLoadingArrived, isError: isErrorArrived, data: arrivedOrders = [] } = useQuery<ShipmentOrder[]>({
        queryKey: ['arrivedOrders'],
        queryFn: getIOSOutstanding,
    });

    // Fetch data for INSPECTED
    const { isLoading: isLoadingInspected, isError: isErrorInspected, data: inspectedOrders = [] } = useQuery<ShipmentOrder[]>({
        queryKey: ['inspectedOrders'],
        queryFn: getBOSOutstanding,
    });

    // Fetch data for BUNKERED
    const { isLoading: isLoadingBunkered, isError: isErrorBunkered, data: bunkeredOrders = [] } = useQuery<ShipmentOrder[]>({
        queryKey: ['bunkeredOrders'],
        queryFn: getPOSToLoad,
    });

    // Fetch data for LOADED
    const { isLoading: isLoadingLoaded, isError: isErrorLoaded, data: loadedOrders = [] } = useQuery<ShipmentOrder[]>({
        queryKey: ['loadedOrders'],
        queryFn: getPOSFinished,
    });

    // Inspect Order Mutation
    const {
        mutateAsync: inspectOrder,
        isError: isInspectError,
    } = useMutation({
        mutationFn: inspectShipmentOrder,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['arrivedOrders'] });
            queryClient.invalidateQueries({ queryKey: ['inspectedOrders'] });
        },
    });

    // Bunker Order Mutation
    const {
        mutateAsync: bunkerOrder,
        isError: isBunkerError,
    } = useMutation({
        mutationFn: bunkerShipmentOrder,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['inspectedOrders'] });
            queryClient.invalidateQueries({ queryKey: ['bunkeredOrders'] });
        },
    });

    return (
        <Grid container spacing={6} sx={{ height: '100vh' }}>
            <ShipmentCategory
                title="ARRIVED"
                isLoading={isLoadingArrived}
                isError={isErrorArrived}
                orders={arrivedOrders}
                showActionButton
                onInspect={inspectOrder}
                inspectError={isInspectError}
            />
            <ShipmentCategory
                title="INSPECTED"
                isLoading={isLoadingInspected}
                isError={isErrorInspected}
                orders={inspectedOrders}
                showActionButton
                onBunker={bunkerOrder}
                bunkerError={isBunkerError}
            />
            <ShipmentCategory
                title="BUNKERED"
                isLoading={isLoadingBunkered}
                isError={isErrorBunkered}
                orders={bunkeredOrders}
            />
            <ShipmentCategory
                title="LOADED"
                isLoading={isLoadingLoaded}
                isError={isErrorLoaded}
                orders={loadedOrders}
            />
        </Grid>
    );
}
