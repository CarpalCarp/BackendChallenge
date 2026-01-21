export const dummyLocations = [
  { locationId: 'locationId123', name: 'New York', createDate: '1/20/2026' },
  { locationId: 'locationId124', name: 'Utah', createDate: '1/15/2026' },
  { locationId: 'locationId125', name: 'Nevada', createDate: '6/5/2015' }
];

export const dummyCustomers = [
  {
    customerId: 'customerId123',
    locationId: 'locationId123',
    firstName: 'John',
    lastName: 'Doe',
    email: 'johndoe@gmail.com',
    phone: '123-456-7890',
    createdDate: '6/13/2019'
  },
  {
    customerId: 'customerId124',
    locationId: 'locationId124',
    firstName: 'Harry',
    lastName: 'Potter',
    email: 'harrypotter@gmail.com',
    phone: '123-456-7880',
    createdDate: '6/14/2019'
  },
  {
    customerId: 'customerId125',
    locationId: 'locationId125',
    firstName: 'Ronald',
    lastName: 'Weasley',
    email: 'ronweasly@gmail.com',
    phone: '123-456-7459',
    createdDate: '6/5/2019'
  }
];

export const dummyCustomerLogs = [
  {
    customerId: 'customerId123',
    type: 'Medical',
    text: 'Some text here',
    date: '4/9/2020'
  },
  {
    customerId: 'customerId123',
    type: 'Housing',
    text: 'Dummy text here',
    date: '4/4/2020'
  },
  {
    customerId: 'customerId124',
    type: 'Housing',
    text: 'Some more text here',
    date: '5/5/2021'
  }
];
