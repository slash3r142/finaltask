import type {CustomerResponse, Training, NewCustomer , Customer, NewTraining} from './types';

export const fetchCustomers = (): Promise<CustomerResponse> => {
  return fetch(`${import.meta.env.VITE_API_URL}/customers`).then((response) => {
    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }
    return response.json();
  });
};

export const fetchTrainings = (): Promise<Training[]> => {
  return fetch(`${import.meta.env.VITE_API_URL}/gettrainings`).then((response) => {
    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }
    return response.json();
  }); // both GET methods  
  //as explained in recipe list example 
};

export const addCustomer = (customer: NewCustomer): Promise<Customer> => {
  return fetch(`${import.meta.env.VITE_API_URL}/customers`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(customer),
    //since both PUT and POST are used for creating new records 
    //we need to specify the content type and transform the 
    //raw javascript object (customer and trainig) into a string 
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }
    return response.json();
  });
};



export const updateCustomer = (id: number, customer: NewCustomer): Promise<Customer> => {
  return fetch(`${import.meta.env.VITE_API_URL}/customers/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(customer),
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }
    return response.json();
  });
};

export const deleteCustomer = (id: number): Promise<void> => {
  return fetch(`${import.meta.env.VITE_API_URL}/customers/${id}`, {
    method: 'DELETE',
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }
  }); //no return response.json() because server replies with 204 empty body (void) 
};

export const addTraining = (training: NewTraining): Promise<Training> => {
  return fetch(`${import.meta.env.VITE_API_URL}/trainings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(training),
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }
    return response.json();
  }); 
};


export const deleteTraining = (id: number): Promise<void> => {
  return fetch(`${import.meta.env.VITE_API_URL}/trainings/${id}`, {
    method: 'DELETE',
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`Error in fetch: ${response.status} ${response.statusText}`);
    }
  });
};