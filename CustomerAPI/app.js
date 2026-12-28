const express = require("express");

const app = express();
app.use(express.json());

let customers = [
    { id: 1, name: "Rahul", email: "rahul@gmail.com" },
    { id: 2, name: "Amit", email: "amit@gmail.com" }
];

// GET - Get all customers
app.get("/api/customers", (req, res) => {
    res.json(customers);
});

// POST - Add a customer
app.post("/api/customers", (req, res) => {
    const customer = {
        id: customers.length + 1,
        name: req.body.name,
        email: req.body.email
    };

    customers.push(customer);
    res.status(201).json(customer);
});

// PUT - Update a customer
app.put("/api/customers/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const customer = customers.find(c => c.id === id);

    if (!customer) {
        return res.status(404).json({ message: "Customer not found" });
    }

    customer.name = req.body.name;
    customer.email = req.body.email;

    res.json(customer);
});

// DELETE - Delete a customer
app.delete("/api/customers/:id", (req, res) => {
    const id = parseInt(req.params.id);

    customers = customers.filter(c => c.id !== id);

    res.json({ message: "Customer deleted successfully" });
});

// Start server
app.listen(3000, "0.0.0.0", () => {
    console.log("Customer API running on port 3000");
});
