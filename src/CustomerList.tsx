import { useState, useEffect } from 'react';
import { DataGrid} from '@mui/x-data-grid';
import type {GridColDef } from '@mui/x-data-grid';
import { Box, Button,Stack, TextField } from '@mui/material';
import {AppBar, Toolbar, Container} from '@mui/material'
import type { Customer } from './types';
import {fetchCustomers} from './finalApi'

export default function CustomerList(){
    const[customers, setCustomers]= useState<Customer[]>([]);
    
    useEffect(() => {
    fetchCustomers()
      .then((data) => setCustomers(data._embedded.customers))
      .catch((error) => console.error(error));
  }, []); // empty dependecy array for single load 

const columns: GridColDef[] = [
    { field: 'firstname', headerName: 'First name', width: 150 },
    { field: 'lastname', headerName: 'Last name', width: 150 },
    { field: 'streetaddress', headerName: 'Street address', width: 180 },
    { field: 'postcode', headerName: 'Post code', width: 110 },
    { field: 'city', headerName: 'City', width: 130 },
    { field: 'email', headerName: 'Email', width: 200 },
    { field: 'phone', headerName: 'Phone', width: 150 },
  ];

    //Stack for proper alignment and AppBar (for visuals) such as in 
    //https://haagahelia.github.io/frontendprogramming/docs/3rdpartycomponents/mui 
  return (
    <>
    <AppBar 
    position="static"
    color='default'
    sx={{mt:2
    }}
    >
      <Toolbar sx={{ fontSize: '1.3rem', fontWeight: 'bold' }}>
         Customers</Toolbar>
    </AppBar>
    <Container maxWidth="lg">
    <Stack 
    spacing={2} 
    sx={{ mt: 2 }}>
      <Box sx={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={customers}
          columns={columns}
          getRowId={(row) => row._links.self.href}
          //the link "https://customer-rest-service-frontend-personaltrainer.2.rahtiapp.fi/api/customers/23"
          //acts as a unique ID which is needed for DataGrid, which then nullifies
          // the need for generating a unique ID such as through uuid() library.
          showToolbar
          //allows searching 
        />
      </Box>
    </Stack>
    </Container>
    </>
  );

}