import { useTheme } from '@mui/material/styles';
import {
    CssBaseline,
    ListItem,
    ListItemButton,
    ListItemIcon,
    Toolbar,
    useMediaQuery,
    Typography
} from '@mui/material';
import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ProductionQuantityLimitsIcon from '@mui/icons-material/ProductionQuantityLimits';
import PeopleIcon from '@mui/icons-material/People';
import AddBoxIcon from '@mui/icons-material/AddBox';
import InventoryIcon from '@mui/icons-material/Inventory';
import { Box, List } from "@mui/material";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import CreateProductForm from './CreateProductForm';
import ProductsTable from './ProductsTable';
import CustomersTable from './CustomersTable';
import OrdersTable from './OrdersTable';
import AdminDashboard from './AdminDashboard';

const menu = [
    { name: "Dashboard", path: "/admin", icon: <DashboardIcon /> },
    { name: "Products", path: "/admin/products", icon: <InventoryIcon /> },
    { name: "Customers", path: "/admin/customers", icon: <PeopleIcon /> },
    { name: "Orders", path: "/admin/orders", icon: <ProductionQuantityLimitsIcon /> },
    { name: "AddProduct", path: "/admin/product/create", icon: <AddBoxIcon /> },
];

const Admin = () => {
    const theme = useTheme();
    const isLargeScreen = useMediaQuery(theme.breakpoints.up("lg"));
    const [sideBarVisible, setSideBarVisible] = useState(false);
    const navigate = useNavigate();

    const drawer = (
        <Box
            sx={{
                width: 220,
                height: "100vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                borderRight: "1px solid #e5e7eb",
                backgroundColor: "#ffffff",
                boxShadow: "2px 0 12px rgba(0,0,0,0.05)"
            }}
        >
            {/* TOP SECTION */}
            <Box>
                {isLargeScreen && <Toolbar />}

                {/* Logo / Title */}
                <Typography
                    variant="h6"
                    sx={{
                        px: 3,
                        pb: 2,
                        fontWeight: 700,
                        color: "#1976d2",
                        letterSpacing: 1
                    }}
                >
                    SHOPORA ADMIN
                </Typography>

                <List>
                    {menu.map((item, index) => (
                        <ListItem disablePadding key={index}>
                            <ListItemButton
                                onClick={() => navigate(item.path)}
                                sx={{
                                    mx: 1,
                                    borderRadius: 2,
                                    mb: 0.5,
                                    transition: "0.25s",
                                    "&:hover": {
                                        backgroundColor: "#f1f5f9",
                                        transform: "translateX(4px)"
                                    }
                                }}
                            >
                                <ListItemIcon
                                    sx={{
                                        color: "#1976d2",
                                        minWidth: 36
                                    }}
                                >
                                    {item.icon}
                                </ListItemIcon>

                                <Typography fontWeight={500}>
                                    {item.name}
                                </Typography>
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
            </Box>

            {/* BOTTOM SECTION */}
            <List sx={{ mb: 2 }}>
                <ListItem disablePadding>
                    <ListItemButton
                        sx={{
                            mx: 1,
                            borderRadius: 2,
                            "&:hover": {
                                backgroundColor: "#f1f5f9"
                            }
                        }}
                    >
                        <ListItemIcon sx={{ color: "#1976d2" }}>
                            <AccountCircleIcon />
                        </ListItemIcon>
                        <Typography fontWeight={500}>
                            Account
                        </Typography>
                    </ListItemButton>
                </ListItem>
            </List>
        </Box>
    );

    return (
        <div>
            <div className="flex bg-gray-50 min-h-screen">
                <CssBaseline />

                {/* Sidebar */}
                <div>
                    {drawer}
                </div>

                {/* Main Content */}
                <div className='w-[85%] p-6'>
                    <Routes>
                        <Route path='/' element={<AdminDashboard />} />
                        <Route path='/product/create' element={<CreateProductForm />} />
                        <Route path='/products' element={<ProductsTable />} />
                        <Route path='/orders' element={<OrdersTable />} />
                        <Route path='/customers' element={<CustomersTable />} />
                    </Routes>
                </div>

            </div>
        </div>
    );
}

export default Admin;