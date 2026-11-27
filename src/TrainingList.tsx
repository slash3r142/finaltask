import { useState, useEffect } from 'react';
import { DataGrid} from '@mui/x-data-grid';
import type {GridColDef } from '@mui/x-data-grid';
import { Box, Button,Stack, TextField, Container } from '@mui/material';
import {AppBar, Toolbar} from '@mui/material' // added for aesthetic 

import dayjs from 'dayjs'; // for date 
import type { Training } from './types';
import { fetchTrainings } from './finalApi';

export default function TrainingList() {
  const [trainings, setTrainings] = useState<Training[]>([]);

  useEffect(() => {
    fetchTrainings()
      .then((data) => setTrainings(data))
      //gettrainings returns plain array (not embedded) which is why 
      //data is passed directly
      .catch((error) => console.error(error));
  }, []);

  const columns: GridColDef[] = [
    { field: 'activity', headerName: 'Activity', width: 180 },
    {
      field: 'date',
      headerName: 'Date',
      width: 180,
      valueFormatter: (value) => (value? dayjs(value).format('DD.MM.YYYY HH:mm:ss') : 'Date Unavailable'),
    },
    { field: 'duration', headerName: 'Duration (in min)', width: 140 },
    {
      field: 'customer',
      headerName: 'Customer',
      width: 200,
      valueGetter: (_, row) => // value not needed 
      {
        if(row.customer) {
            return `${row.customer.firstname} ${row.customer.lastname}`}
        else    {
                return ''; //empty string if customer == null 
            }
        }
    },
    //https://next.mui.com/x/react-data-grid/column-definition/

    //since field customer derives to "TrainingCustomer | null;" (source - types.ts)
    // DataGrid cannot render it directly. Therefore we transform it to string containing first and lastname
    // which makes it sortable 
  ];

  return (

    <>
    <AppBar 
    position="static"
    color='default'
    sx={{mt:2
    }}
    >
      <Toolbar
       sx={{ fontSize: '1.3rem', fontWeight: 'bold' }}>
         Trainings</Toolbar>
    </AppBar>
    <Container maxWidth="lg">
    <Stack spacing={2} sx={{ width: '100%', mt: 2 }}>
      <Box sx={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={trainings}
          columns={columns}
          getRowId={(row) => row.id}
          showToolbar
          //allows searching 
        />
      </Box>
    </Stack>
    </Container>
    </>
  );
}