import { Outlet, NavLink } from "react-router-dom"; // Use NavLink instead of Link


export function Layout() {
    return (
        <div>
            <nav style={{ display: 'flex', justifyContent: 'center', marginTop: '20px', marginBottom: '20px', alignItems: 'flex-start' }}>
                <ul style={{listStyle: 'none', padding: 0, display: 'flex', alignItems: 'center'}}>
                    <li style={{margin: '10px'}}>
                        <NavLink
                            to="/trucks"
                            style={({isActive}) => ({
                                display: 'inline-block',
                                width: '150px',
                                height: '50px',
                                borderRadius: '8px',
                                backgroundColor: isActive ? '#115293' : '#1976d2', // Change color if active
                                color: '#fff',
                                boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
                                textDecoration: 'none', // Remove underline
                                textAlign: 'center', // Center text
                                lineHeight: '50px', // Center text vertically
                                transition: 'background-color 0.3s, box-shadow 0.3s',
                            })}
                        >
                            Trucks
                        </NavLink>
                    </li>
                    <li style={{margin: '10px'}}>
                        <NavLink
                            to="/ships"
                            style={({isActive}) => ({
                                display: 'inline-block',
                                width: '150px',
                                height: '50px',
                                borderRadius: '8px',
                                backgroundColor: isActive ? '#115293' : '#1976d2',
                                color: '#fff',
                                boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
                                textDecoration: 'none',
                                textAlign: 'center',
                                lineHeight: '50px',
                                transition: 'background-color 0.3s, box-shadow 0.3s',
                            })}
                        >
                            Ships
                        </NavLink>
                    </li>
                    <li style={{margin: '10px'}}>
                        <NavLink
                            to="/warehouses"
                            style={({isActive}) => ({
                                display: 'inline-block',
                                width: '150px',
                                height: '50px',
                                borderRadius: '8px',
                                backgroundColor: isActive ? '#115293' : '#1976d2',
                                color: '#fff',
                                boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
                                textDecoration: 'none',
                                textAlign: 'center',
                                lineHeight: '50px',
                                transition: 'background-color 0.3s, box-shadow 0.3s',
                            })}
                        >
                            Warehouse
                        </NavLink>
                    </li>
                    <li style={{margin: '10px'}}>
                        <NavLink
                            to="/appointment"
                            style={({isActive}) => ({
                                display: 'inline-block',
                                width: '150px',
                                height: '50px',
                                borderRadius: '8px',
                                backgroundColor: isActive ? '#115293' : '#1976d2',
                                color: '#fff',
                                boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
                                textDecoration: 'none',
                                textAlign: 'center',
                                lineHeight: '50px',
                                transition: 'background-color 0.3s, box-shadow 0.3s',
                            })}
                        >
                            Appointment
                        </NavLink>
                    </li>

                    <li style={{margin: '10px'}}>
                        <NavLink
                            to="/shipmentorder"
                            style={({isActive}) => ({
                                display: 'inline-block',
                                width: '150px',
                                height: '50px',
                                borderRadius: '8px',
                                backgroundColor: isActive ? '#115293' : '#1976d2',
                                color: '#fff',
                                boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)',
                                textDecoration: 'none',
                                textAlign: 'center',
                                lineHeight: '50px',
                                transition: 'background-color 0.3s, box-shadow 0.3s',
                            })}
                        >
                            Shipment Order
                        </NavLink>
                    </li>
                </ul>
            </nav>

            <Outlet/>
        </div>
    );
}
