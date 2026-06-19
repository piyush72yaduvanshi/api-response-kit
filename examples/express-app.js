const express = require("express");
const response = require("response-kit");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
response.success(
res,
{
project: "Response Kit",
version: "1.0.0"
},
"API Working Successfully"
);
});

app.get("/users", (req, res) => {
const users = [
{
id: 1,
name: "John"
},
{
id: 2,
name: "Jane"
}
];

response.success(
res,
users,
"Users fetched successfully"
);
});

app.get("/user/:id", (req, res) => {
response.notFound(
res,
"User not found"
);
});

app.post("/user", (req, res) => {
const user = {
id: 1,
name: "John"
};

response.created(
res,
user,
"User created successfully"
);
});

app.post("/login", (req, res) => {
response.validationError(
res,
{
email: "Email is required",
password: "Password is required"
}
);
});

app.get("/products", (req, res) => {
const products = [
{
id: 1,
name: "Laptop"
}
];

response.paginate(
res,
products,
1,
10,
100
);
});

app.listen(5000, () => {
console.log(
"Server running on port 5000"
);
});
