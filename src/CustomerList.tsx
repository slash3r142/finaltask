import { useState, useEffect } from 'react';
import { DataGrid} from '@mui/x-data-grid';
import type {GridColDef } from '@mui/x-data-grid';
import { Box, Button,Stack, TextField } from '@mui/material';
import {AppBar, Toolbar, Container, Dialog, DialogContent, DialogTitle, DialogActions} from '@mui/material'
import type { Customer, NewCustomer } from './types';
import {fetchCustomers, addCustomer,updateCustomer,deleteCustomer} from './finalApi'


import AddIcon from '@mui/icons-material/Add';
import ClearIcon from '@mui/icons-material/Clear';	
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';


const emptyCustomer: NewCustomer = {
  firstname: '',
  lastname: '',
  streetaddress: '',
  postcode: '',
  city: '',
  email: '',
  phone: '', //for initialising customer to blank or setting state to blank 
  //after updating customer 
};


export default function CustomerList(){
    const[customers, setCustomers]= useState<Customer[]>([]);
    
  const [newCustomer, setNewCustomer] = useState<NewCustomer>(emptyCustomer);
  const [editId, setEditId] = useState<number | null>(null);
  //parallel to the carshop example 

  const [customerDelete, setCustomerDelete] = useState<Customer|null>(null);
  //needed for DIalog 


    useEffect(() => {
    fetchCustomers()
      .then((data) => setCustomers(data._embedded.customers))
      .catch((error) => console.error(error));
  }, []); // empty dependecy array for single load 


  const handleAddCustomer = () => {
    if (!(newCustomer.firstname &&
    newCustomer.lastname &&
    newCustomer.streetaddress &&
    newCustomer.postcode &&
    newCustomer.city &&
    newCustomer.email &&
    newCustomer.phone)) return; 
    //input validity check 

    addCustomer(newCustomer)
      .then((savedCustomer) => {
        setCustomers([...customers, savedCustomer]);
        //appends savedcustoemr to array of customers
        setNewCustomer(emptyCustomer);
        //clears input after setting 
      })
      .catch((err) => console.error(err));
  };



  const handleEditClick = (customer: Customer) => {
    const id = Number(customer._links.self.href.split('/').pop());
    //as in the car shop example - this yields the exact link 
    //such as https://customer-rest-service-frontend-personaltrainer.2.rahtiapp.fi/api/customers/114
    // split cuts the string at every '/' resulting in array of 
    // "https:,","","customer-rest-service...",...,"114"
    // pop() gives the top element - "114" and number converts it to number
    setEditId(id);
    setNewCustomer({
      firstname: customer.firstname,
      lastname: customer.lastname,
      streetaddress: customer.streetaddress,
      postcode: customer.postcode,
      city: customer.city,
      email: customer.email,
      phone: customer.phone,
    });
  };

  const handleUpdateCustomer = () => {
    if (editId === null || !(newCustomer.firstname &&
    newCustomer.lastname &&
    newCustomer.streetaddress &&
    newCustomer.postcode &&
    newCustomer.city &&
    newCustomer.email &&
    newCustomer.phone)) return;

    updateCustomer(editId, newCustomer)
      .then((updatedCustomer) => {
        setCustomers( // replaces old array with new one 
          customers.map((customer) =>
            customer._links.self.href === updatedCustomer._links.self.href
              ? updatedCustomer : customer 
              // its not possible to overwrite customer directly 
              // (customer=updatedCustomer) which is why 
          //map is used to loop all over every item and update the customer  
          )
        );
        setEditId(null);
        setNewCustomer(emptyCustomer);
      })
      .catch((err) => console.error(err));
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setNewCustomer(emptyCustomer);
  }; 
  //this is needed if the user deletes a customer while editing it 



const handleDelete = () => {
    if (customerDelete==null) return;

    const id = Number(customerDelete._links.self.href.split('/').pop());

    deleteCustomer(id)
      .then(() => {
        setCustomers(customers.filter((customer) => customer._links.self.href !== customerDelete._links.self.href));
        if (editId === id) {
          setEditId(null);
          setNewCustomer(emptyCustomer);
          //reset state 
        }
        setCustomerDelete(null);
      })
      .catch((err) => console.error(err));
  };
  

const columns: GridColDef[] = [
    { field: 'firstname', headerName: 'First name', width: 150 },
    { field: 'lastname', headerName: 'Last name', width: 150 },
    { field: 'streetaddress', headerName: 'Street address', width: 180 },
    { field: 'postcode', headerName: 'Post code', width: 110 },
    { field: 'city', headerName: 'City', width: 130 },
    { field: 'email', headerName: 'Email', width: 200 },
    { field: 'phone', headerName: 'Phone', width: 150 },
    {
      field: 'Edit', width:100, sortable:false,
       renderCell: (params)=>(
        <Button size="small" 
        startIcon={<EditIcon/>}
        onClick={()=>handleEditClick(params.row)}>Edit</Button>
      )
    },
    {field: 'Delete', width: 100, sortable:false,
       renderCell: (params) => (
        <Button size="small" 
        color="error" 
        startIcon={<DeleteIcon/>}
        onClick={() => setCustomerDelete(params.row)}>
          Delete
        </Button>
        //sets customerDelete to not null which triggers dialog opening
       ),
    }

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
    <Stack direction="row" 
      spacing={1}
      
      sx={{alignItems: "center",mt:2}}>
            <TextField
              label="First name"
              size="small"
              value={newCustomer.firstname}
              required
               sx={{ width: 220 }}
              onChange={(event) => setNewCustomer({ ...newCustomer, firstname: event.target.value })}
            />
            <TextField
              label="Last name"
              size="small"
              value={newCustomer.lastname}
               required
               sx={{ width: 220 }}
              onChange={(event) => setNewCustomer({ ...newCustomer, lastname: event.target.value })}
            />
            <TextField
              label="Street address"
              size="small"
               required
               sx={{ width: 445 }}
              value={newCustomer.streetaddress}
              onChange={(event) => setNewCustomer({ ...newCustomer, streetaddress: event.target.value })}
            />
            </Stack>
            <Stack direction="row" 
            spacing={1}
      
            sx={{alignItems: "center",mt:2}}>
            <TextField
              label="Postcode"
              size="small"
              required
              value={newCustomer.postcode}
              onChange={(event) => setNewCustomer({ ...newCustomer, postcode: event.target.value })}
            />
            <TextField
              label="City"
              required
              size="small"
              value={newCustomer.city}
              onChange={(event) => setNewCustomer({ ...newCustomer, city: event.target.value })}
            />
            <TextField
              label="Email"
              required
              size="small"
              value={newCustomer.email}
              onChange={(event) => setNewCustomer({ ...newCustomer, email: event.target.value })}
            />
            <TextField
              label="Phone"
              required
              size="small"
              value={newCustomer.phone}
              onChange={(event) => setNewCustomer({ ...newCustomer, phone: event.target.value })}
            />
            {editId === null ? (
              <Button variant="contained"
                size="small" 
                onClick={handleAddCustomer}
                
                 startIcon={<AddIcon/>}
                 sx={{ whiteSpace: 'nowrap', flexShrink: 0 }}
                >
                Add Customer
              </Button>
            ) : ( //switches between add and update 
              <>
                <Button variant="contained"
                color="success" size="small" onClick={handleUpdateCustomer}>
                  Update Customer
                </Button>
                <Button variant="outlined"  
                startIcon={<ClearIcon/>}
                color="error"
                size="small" onClick={handleCancelEdit}>
                  Cancel
                </Button>
              </>
            )}
          </Stack>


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


    <Dialog 
    open={customerDelete !== null}
    onClose={() => setCustomerDelete(null)}>
      <DialogTitle>Delete Customer</DialogTitle>
      <DialogContent>
        Are you sure you want to delete{' '} {/*whitespace*/}
        {customerDelete ? `${customerDelete.firstname} ${customerDelete.lastname}` : ''}? {/* leaving just `${customerDelete.firstname} ${customerDelete.lastname}` isnt allowed
        by TS and results in error "customerDelete is possibly null" so the check is needed  */}
        <br />
        <br />
        Deleting a customer will also delete all associated training sessions for that customer. This operation cannot be undone, 
        so ensure that you want to delete both the customer and all their training sessions before making this request.
          {/*Source: https://juhahinkula.github.io/personaltrainerdocs/customers/ */ }
      </DialogContent>

      <DialogActions>
        <Button onClick={() => setCustomerDelete(null)}>No</Button>
        <Button color="error" onClick={handleDelete}>
          Yes
        </Button>
      </DialogActions>
    </Dialog>
    </>
  );// https://mui.com/material-ui/react-dialog/
  // confirmation Dialogs - the code on this website uses 
  //separate functions for setting the onClose to the value or to null 
  // I have done that directly in the Dialog using the setter function setCustomerDelete 


  //Every row in the Trainings sheet must belong to a valid customer ID so deleting 
  //a customer automatically delets the trainigns 
}