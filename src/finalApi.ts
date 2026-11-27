import type {CustomerResponse, Training } from './types';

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