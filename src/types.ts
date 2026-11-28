


//https://customer-rest-service-frontend-personaltrainer.2.rahtiapp.fi/api/customers
export type Customer = {
  firstname: string;
  lastname: string;
  streetaddress: string;
  postcode: string;
  city: string;
  email: string;
  phone: string;
  _links: {
    self: {
      href: string;
    };
    customer: {
      href: string;
    };
    trainings: {
      href: string;
    };
  };
};
//response is outer wrap as in recipe list example (because of embedded)
//https://haagahelia.github.io/frontendprogramming/docs/networking/listhandling
export type CustomerResponse = {
  _embedded: {
    customers: Customer[];
  };
};

//https://customer-rest-service-frontend-personaltrainer.2.rahtiapp.fi/api/gettrainings
//training customer represents  the customer subgroup which is listed after duration and activity
//  with attributes - id, first name,... 
export type TrainingCustomer = {
  id: number;
  firstname: string;
  lastname: string;
  streetaddress: string;
  postcode: string;
  city: string;
  email: string;
  phone: string;
};
//training from gettrainings 
export type Training = {
  id: number;
  date: string;
  duration: number;
  activity: string;
  customer: TrainingCustomer | null;
};


export type NewCustomer = {
  firstname: string;
  lastname: string;
  streetaddress: string;
  postcode: string;
  city: string;
  email: string;
  phone: string;
}; 
//needed for POST and PUT methods 


//for POST 
export type NewTraining = {
  date:string;
  activity: string;
  duration: number;
  customer: string;
}
//customer is of type string because creating
// a customer requires a URL link pointing to that customer
