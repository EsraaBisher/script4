// Array
let users = ['Ahmed', 'Mohamed', 'Hassan', 'Ali'];

function showUsers() {
  console.clear();
  console.table(users);
}

function addNewUser() {
  let newUser = prompt('Please Enter your name');
  users.push(newUser);
  showUsers();
}

function editName() {
  let indexToUpdate = +prompt('Please Enter user index to Update');
  let newValue = prompt('Please Enter New Name');
  users[indexToUpdate] = newValue;
  showUsers();
}

function removeUser() {
  // splice(index , noOfCuts);
  let indexToDelete = +prompt('Please Enter user index you want to delete');
  users.splice(indexToDelete , 1);
  showUsers();
}



// task
let phoneNames = ['iphone 15','iphone 16', 'iphone 17' ];
let phonePrice = [500 , 600 , 700];
let phoneQties = [10 , 9 , 3];

function showPhones()  {
console.clear();
console.table(phoneNames);
console.table(phonePrice);
console.table(phoneQties);
}

function addNew() {
let NewphoneNames = prompt('Please Enter New Phone Name');
let NewphonePrice = +prompt('Please Enter New Phone Price');
let NewphoneQties = +prompt('Please Enter New Phone Qty');

phoneNames.push(NewphoneNames);
phonePrice.push(NewphonePrice);
phoneQties.push(NewphoneQties);

showPhones();
}

function deletephone() {
let indextodelete = +prompt('Please Enter  Phone Name want to delete');
phoneNames.splice(indextodelete ,1)
phonePrice.splice(indextodelete ,1);
phoneQties.splice(indextodelete ,1);

showPhones();
}

function updatename() {
let index = +prompt('Please Enter  Phone Name want to update');
let newvalue = prompt('Please Enter New Phone Name');
phoneNames[index] = newvalue;

showPhones();
}

function updateprice() {
let index = +prompt('Please Enter  Phone price want to update');
let newvalue = prompt('Please Enter New Phone Name');
phonePrice[index] = newvalue;

showPhones();
}

function updateqty() {
let index = +prompt('Please Enter  Phone Name want to update');
let newvalue = prompt('Please Enter New Phone qty');
phoneQties[index] = newvalue;

showPhones();
}