// Question 1
{
  let student = {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "B"
  };

  console.log("Name: " + student.name);
  console.log("Age: " + student.age);
  console.log("Major: " + student.major);
  console.log("Grade: " + student.grade);
}


// Question 2
{
  let car = {
    brand: "Toyota",
    model: "Corolla",
    color: "Blue",
    year: 2023
  };

  console.log(car.brand);
  console.log(car.model);
}


// Question 3
{
  let book = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    pages: 180,
    genre: "Fiction"
  };

  console.log(book["title"]);
  console.log(book["author"]);
}


// Question 4
{
  let student = {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "B"
  };

  student.age = 21;
  student.grade = "A";

  console.log(student.age);
  console.log(student.grade);
}


// Question 5
{
  let customer = {
    name: "Hodan",
    phone: "0612345678",
    city: "Mogadishu"
  };

  customer["city"] = "Hargeisa";

  console.log(customer["city"]);
}


// Question 6
{
  let student = {
    name: "Amina",
    major: "Data Science"
  };

  student.nationality = "Somali";
  student["phoneNumber"] = "0615555555";

  console.log(student.name);
  console.log(student.major);
  console.log(student.nationality);
  console.log(student.phoneNumber);
}


// Question 7
{
  let student = {
    name: "Ahmed",
    age: 22,
    major: "Information Technology",
    greet: function () {
      console.log("Hello, my name is " + this.name);
    }
  };

  student.greet();
}


// Question 8
{
  let bankAccount = {
    holderName: "Mohamed",
    balance: 2500,
    showBalance: function () {
      console.log("Account Holder: " + this.holderName);
      console.log("Balance: " + this.balance);
    }
  };

  bankAccount.showBalance();
}


// Question 9
{
  let product = {
    name: "Laptop",
    price: 750,
    quantity: 10,
    calculateTotal: function () {
      return this.price * this.quantity;
    }
  };

  let total = product.calculateTotal();
  console.log("Total value: " + total);
}


// Question 10
{
  let employee = {
    name: "Fatima",
    position: "Developer",
    department: "IT",
    salary: 900
  };

  for (let key in employee) {
    console.log(key + ": " + employee[key]);
  }
}


// Question 11
{
  let student = {
    name: "Hassan",
    age: 21,
    major: "Computer Science",
    grade: "A"
  };

  let keys = Object.keys(student);
  console.log(keys);
}


// Question 12
{
  let student = {
    name: "Maryan",
    age: 20,
    major: "Data Science",
    grade: "B"
  };

  let values = Object.values(student);
  console.log(values);
}


// Question 13
{
  let product = {
    name: "Phone",
    price: 350,
    category: "Electronics",
    stock: 20
  };

  let entries = Object.entries(product);

  for (let i = 0; i < entries.length; i++) {
    console.log(entries[i][0] + ": " + entries[i][1]);
  }
}


// Question 14
{
  let student = {
    name: "Ahmed",
    age: 21,
    major: "Computer Science",
    courses: ["JavaScript", "Python", "SQL"]
  };

  console.log("Name: " + student.name);
  console.log("Courses:");

  for (let i = 0; i < student.courses.length; i++) {
    console.log(student.courses[i]);
  }
}


// Question 15
{
  let employee = {
    name: "Hodan",
    position: "Data Analyst",
    skills: ["Python", "SQL", "Excel", "Power BI"]
  };

  console.log("Name: " + employee.name);
  console.log("Skills:");

  for (let i = 0; i < employee.skills.length; i++) {
    console.log(employee.skills[i]);
  }
}


// Question 16
{
  let restaurant = {
    name: "Hodan Restaurant",
    location: "Mogadishu",
    menu: ["Rice", "Pasta", "Chicken", "Fish"]
  };

  console.log("Restaurant: " + restaurant.name);
  console.log("First item: " + restaurant.menu[0]);
  console.log("Last item: " + restaurant.menu[restaurant.menu.length - 1]);
}


// Question 17
{
  let student = {
    name: "Amina",
    courses: ["Statistics", "Python", "Machine Learning", "Database"]
  };

  student.courses.push("NLP");
  student.courses[3] = "SQL";

  console.log(student);
}


// Question 18
{
  let student = {
    name: "Abdullahi",
    address: {
      city: "Mogadishu",
      district: "Hodan",
      street: "Makaar"
    }
  };

  console.log("Name: " + student.name);
  console.log("City: " + student.address.city);
}


// Question 19
{
  let customer = {
    name: "Khadra",
    account: {
      accountNumber: "ACC5001",
      accountType: "Savings",
      balance: 3200
    }
  };

  console.log("Name: " + customer.name);
  console.log("Balance: " + customer.account.balance);
}


// Question 20
{
  let employee = {
    name: "Hassan",
    position: "IT Manager",
    contact: {
      phone: "0611122334",
      email: "hassan@company.com"
    }
  };

  employee.contact.phone = "0699988776";

  console.log("Phone: " + employee.contact.phone);
  console.log("Email: " + employee.contact.email);
}


// Question 21
{
  let student = {
    name: "Mohamed",
    studentId: "S001",
    courses: ["JavaScript", "Database", "Networking"],
    address: {
      city: "Mogadishu",
      district: "Wadajir"
    }
  };

  console.log("Name: " + student.name);
  console.log("Second course: " + student.courses[1]);
  console.log("City: " + student.address.city);
}


// Question 22
{
  let product = {
    name: "Laptop",
    price: 900,
    features: ["8GB RAM", "256GB SSD", "Core i5"],
    supplier: {
      name: "SomTech",
      country: "Somalia"
    }
  };

  console.log("Product: " + product.name);
  console.log("Features:");

  for (let i = 0; i < product.features.length; i++) {
    console.log(product.features[i]);
  }

  console.log("Supplier: " + product.supplier.name);
}


// Question 23
{
  function Student(name, age, major) {
    this.name = name;
    this.age = age;
    this.major = major;
  }

  let student1 = new Student("Ali", 20, "Computer Science");
  let student2 = new Student("Amina", 22, "Data Science");

  console.log("Student 1:");
  console.log(student1.name);
  console.log(student1.age);
  console.log(student1.major);

  console.log("Student 2:");
  console.log(student2.name);
  console.log(student2.age);
  console.log(student2.major);
}


// Question 24
{
  class Car {
    constructor(brand, year) {
      this.brand = brand;
      this.year = year;
    }

    showInfo() {
      console.log("Brand: " + this.brand + ", Year: " + this.year);
    }
  }

  let car1 = new Car("Toyota", 2022);
  let car2 = new Car("BMW", 2024);

  car1.showInfo();
  car2.showInfo();
}


// Question 25
{
  let jsonText = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

  let student = JSON.parse(jsonText);

  console.log("Name: " + student.name);
  console.log("Courses:");
  for (let i = 0; i < student.courses.length; i++) {
    console.log(student.courses[i]);
  }

  student.university = "Jamhuriya University";

  let newJsonText = JSON.stringify(student);
  console.log(newJsonText);
}