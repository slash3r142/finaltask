import { useState, useEffect } from 'react';
import { DataGrid} from '@mui/x-data-grid';
import type {GridColDef } from '@mui/x-data-grid';
import { Box, Button,Stack, TextField, Container,  Dialog, DialogContent, DialogTitle, DialogActions } from '@mui/material';
import {AppBar, Toolbar} from '@mui/material' // added for aesthetic 

import dayjs, {Dayjs} from 'dayjs'; // for date 
import type { Training , Customer} from './types';
import { fetchTrainings,fetchCustomers,addTraining , deleteTraining} from './finalApi';
import { data } from 'react-router-dom';

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import AddIcon from '@mui/icons-material/Add';

import DeleteIcon from '@mui/icons-material/Delete';

const emptyTraining = {
  date: dayjs() as Dayjs | null,
  activity: '',
  duration: '',
  customer: '',
}; 


export default function TrainingList() {
  const [trainings, setTrainings] = useState<Training[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]); 
  const [newTraining, setNewTraining] = useState(emptyTraining);
  const [trainingDelete, setTrainingDelete] = useState<Training | null>(null);

  useEffect(() => {
    fetchTrainings()
      .then((data) => setTrainings(data))
      //gettrainings returns plain array (not embedded) which is why 
      //data is passed directly
      .catch((error) => console.error(error));


    fetchCustomers()
    .then((data) => setCustomers(data._embedded.customers))
    .catch(error => console.error(error));
    //needed to get full list of customers for adding training
    //otherwise gettrainings only shows past trainings, there might be
    // new customers who never did a training 
  }, []);

const handleAddTraining = () => {
    if (!(newTraining.date &&
      newTraining.activity &&
      newTraining.duration &&
      newTraining.customer)
    ) {
      return;
    }

    addTraining({
      date: newTraining.date.toISOString(),
      //converts Dayjs to standardized iso string 
      activity: newTraining.activity,
      duration: Number(newTraining.duration),
      customer: newTraining.customer,
    }) 
    //setTrainings([...trainings, savedTraining]) invalid 
    // because -> Endpoint: /trainings 
      .then(() => fetchTrainings())
      ///trainings writes the new session to the database,
      // and /gettrainings reads the list with new input
      .then((data) => {
        setTrainings(data);
        // updates the datagrid table with the added training 
        setNewTraining(emptyTraining);
        //resets input 
      })
      .catch((err) => console.error(err));
  };

const handleDelete = () => {
    if (trainingDelete==null) return;

    deleteTraining(trainingDelete.id)
      .then(() => {
        setTrainings(trainings.filter((training) => training.id !== trainingDelete.id));
        setTrainingDelete(null);
      })
      .catch((err) => console.error(err));
  };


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
     {field: 'Delete', width: 100, sortable:false,
       renderCell: (params) => (
        <Button size="small" 
        color="error" 
        startIcon={<DeleteIcon/>}
        onClick={() => setTrainingDelete(params.row)}>
          Delete
        </Button>
       ),
    }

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
     
    <Stack spacing={2} sx={{ width: '100%', mt: 3 }}>
       <LocalizationProvider dateAdapter={AdapterDayjs}>
        {/* 
        AdapterDayjs translates between DateTimePicker and Day.js  in both directions 
        https://next.mui.com/x/react-date-pickers/adapters-locale/ */}
        <Stack direction="row" 
        spacing={1}  
        sx={{alignItems: "center",mt:2}}>
          <DateTimePicker
                label="Date"
                format="DD.MM.YYYY HH:mm"
                value={newTraining.date}
                onChange={(newValue) => setNewTraining({ ...newTraining, date: newValue })}
                slotProps={{ textField: { size: 'small' } }}
              />
              <TextField
                label="Activity"
                size="small"
                value={newTraining.activity}
                onChange={(event) => setNewTraining({ ...newTraining, activity: event.target.value })}
              />
              <TextField
                label="Duration (min)"
                type="number"
                size="small"
                sx={{ width: 140 }}
                value={newTraining.duration}
                onChange={(event) => setNewTraining({ ...newTraining, duration: event.target.value })}
              />
              <TextField
                select
                label="Customer"
                size="small"
                sx={{ width: 200 }}
                value={newTraining.customer}
                onChange={(e) => setNewTraining({ ...newTraining, customer: e.target.value })}
                slotProps={{
                  select: {
                    native: true,
                  },
                }}
              >
                <option value="" />
                {customers.map((customer) => (
                  <option key={customer._links.self.href} value={customer._links.self.href}>
                    {customer.firstname} {customer.lastname}
                  </option>
                ))}
              </TextField>
              <Button
                variant="contained"
                size="small"
                onClick={handleAddTraining}
                startIcon={<AddIcon />}
                sx={{ whiteSpace: 'nowrap', flexShrink: 0 }}
              >
                Add Training
              </Button>


        </Stack>
      </LocalizationProvider>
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

    <Dialog 
        open={trainingDelete !== null}
        onClose={() => setTrainingDelete(null)}>
          <DialogTitle>Delete Training</DialogTitle>
          <DialogContent>
            Are you sure you want to delete this training? 
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setTrainingDelete(null)}>No</Button>
            <Button color="error" onClick={handleDelete}>
              Yes
            </Button>
          </DialogActions>
        </Dialog>
    </>
  );
}