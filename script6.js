//example-1
let employee = {
    name : "Niteesh",
    salary : 35000,
    experience : 5
}
if(employee.experience>=5){
    bonus = employee.salary*0.20;
}else if(employee.experience>=2){
    bonus = employee.salary*0.10;
}else{
    bonus = employee.salary*0.05;
}
let finalSalary;
finalSalary = employee.salary+bonus;
console.log("Employee name : "+employee.name);
console.log("Salary : "+employee.salary);
console.log("Experience : "+employee.experience);
console.log("Bonus : "+bonus);
console.log("Final Salary : "+finalSalary);
//example-2
let student = {
    name : "Rahul",
    age : 18,
    percentage : 75

}
if(student.age>=17){
    if(student.percentage>=60){
        console.log("Admission Approved.");
    }else{
        console.log("Admission Rejected.")
    }

}else{
    console.log("Adission Rejected.");
}
//example-3
let choice = 1;
switch(choice){
    case 1:
        console.log("Order Confirmed : Pizza");
        break;
    case 2:
        console.log("Order Confirmed : Burger");
        break;
    case 3:
        console.log("Order Confirmed : Shawarma");
        break;
    case 4:
        console.log("Order Conirmed : Fried Rice");
        break;
    default:
        console.log("Invalid Choice");
        break;
}
//example-4
let students = [
    "Ram",
    "Vijay",
    "Raj",
    "Vishnu",
    "Abhi",
    "John",
    "Vishu",
    "Sunny",
    "Niteesh",
    "Sanju"
];
let count =0;
for(let student of students){
    console.log(student);
    count++;
}
console.log("All Students : "+count);
//example-5
let cart = [
    {product : "Mobile",price : 15000},
    {product : "Headset",price : 2000},
    {product : "Charger",price : 1000}
]
console.log("All Products : ");
cart.forEach(product =>{
    console.log(product.product);
})
let cartValue = 0;
cart.forEach(product =>{
    cartValue += product.price;
})
console.log("Cart Value : "+cartValue);
let expensive = cart[0];

cart.forEach(product =>{
    if(product.price>=expensive.price){
        expensive = product;
    }
})
console.log("Most Expensive Product : "+expensive.product);
console.log("Price  : "+expensive.price);
//example-6
let balance = 10000;
function depositAmount(amount){
    balance += amount;
    console.log("Deposit Amount : "+amount);
}
depositAmount(5000);
function withdrawalAmount(amount){
    balance -= amount;
    console.log("Withdrwal Amount : "+amount);
}
withdrawalAmount(8000);
function checkBalance(c){
    console.log("Remaining Balance : "+balance);

}
checkBalance();
//example-7
let age = 21;
if(age<5){
    console.log("Free Ticket");
}else if(age>=5 && age<=18){
    console.log("Ticket Price 100 Rupees");
}else if(age>=18 && age<=60){
    console.log("Ticket Price 200 Rupees");

}else if(age>60){
    console.log("Ticket Price 120 Rupees");
}
//example-8
let purchase = 8000;
if(purchase>5000){
    discount = purchase *0.20;

}else if(purchase>3000){
    discount = purchase *0.10;

}else if(purchase>1000){
    discount = purchase *0.05;
}else{
    console.log("Not Eligible For Discount");
}
let finalAmount = 0;
finalAmount = purchase-discount;
console.log("Orginal Amount : "+purchase);
console.log("Discount : "+discount);
console.log("Final Amount : "+finalAmount);
//example-9
let foodItems =["Rice","Oil","Sugar","Milk","Egg"];
foodItems.push("Fruits","Meat");
foodItems.shift();
foodItems.pop();
if(foodItems.includes("Milk")){
    console.log("Milks Exists in Food Items");
}else{
    console.log("Milk Does Not Exist In The Food Items");

}

console.log("Final Food Items : ");
console.log(foodItems);
//example-10
let patient = {
    patientName : "Raju",
    patientAge : 22,
    disease : "Cancer",
    doctor : "Sahil"
}
console.log("Patient Details");
for(let key in patient){
    console.log(key + ":" +patient[key]);
}
let {patientName,patientAge,disease,doctor}=patient;
console.log("Patient Name : " +patientName);
console.log("Patient Age : " +patientAge);
console.log("Patient Disease : "+disease);
console.log("Doctor : "+doctor);
//example-11
function sendSMS(){
    console.log("SMS Sent to customer");
}
function placeOrder(callback){
    console.log("Order Placed Successfully");
    callback();

}
placeOrder(sendSMS);
//example-12
function* offers(){
    yield "10% Cashback";
    yield "20% Cashback";
    yield "Free Delivery";
    yield "Buy 1 Get 1";
}
let offer = offers();
console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);
//example-13
let employees = [
    {employeeId : 1,employeeName : "Rahul", employeeSalary : 25000},
    {employeeId : 2,employeeName : "Kavin", employeeSalary : 30000},
    {employeeId : 3,employeeName : "John", employeeSalary : 40000}

];
console.log("Employee Names : ");
employees.forEach(employee =>{
    console.log(employee.employeeName);
});
let totalSalary = 0;
employees.forEach(employee =>{
    totalSalary +=employee.employeeSalary;

});
console.log("Total Salary Expense : "+totalSalary);
let higestSalary = employees[0];
employees.forEach(employee => {
if(employee.salary > higestSalary.employeeSalary){
    higestSalary = employee;
}
});
console.log("Employee with higest salary : ")
console.log(higestSalary.employeeName);
console.log("Salary: " + higestSalary.employeeSalary);
//example-14
let totalSeats = 50;
function bookSeats(seats){
    if(seats<=totalSeats){
        totalSeats -= seats;
        console.log(seats + "Seats Booked Successfully");
        console.log("Available Seats "+totalSeats);
    }else{
        console.log("Booking Rejected - Seats Unavailable");
    }
}
bookSeats(10);
bookSeats(35);
bookSeats(10);
//example-15
let products = {
    Mobile: 15000,
    Laptop: 50000,
    Headphone: 2000,
    Smartwatch: 5000
};
let selectedProducts = ["Mobile", "Headphone", "Smartwatch"];

let totalAmount = 0;

console.log("Selected Products:");

selectedProducts.forEach(product => {
    console.log(product);
    totalAmount += products[product];
});

let gst = totalAmount * 0.18;
let finalBill = totalAmount + gst;

console.log("Total Amount : " + totalAmount);
console.log("GST (18%) : " + gst);
console.log("Final Bill : " + finalBill);