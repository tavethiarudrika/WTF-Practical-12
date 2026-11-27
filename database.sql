CREATE DATABASE BankManagement;
USE BankManagement;

CREATE TABLE Customers (
    customer_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    mobile VARCHAR(10) NOT NULL,
    account_number BIGINT UNIQUE NOT NULL,
    balance DECIMAL(12,2) DEFAULT 0
);

CREATE TABLE Transactions (
    transaction_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    transaction_type VARCHAR(30) NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    transaction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES Customers(customer_id)
);

INSERT INTO Customers (customer_name, email, mobile, account_number, balance)
VALUES ('Rahul Patel', 'rahul@gmail.com', '9876543210', 1234567890, 5000);

INSERT INTO Transactions (customer_id, transaction_type, amount)
VALUES (1, 'Deposit', 5000);

SELECT * FROM Customers;
SELECT * FROM Transactions;
SELECT customer_name, account_number, balance FROM Customers;
SELECT * FROM Transactions WHERE customer_id = 1;
