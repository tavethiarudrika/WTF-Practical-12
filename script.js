let customer = JSON.parse(localStorage.getItem("customer")) || null;
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveData() {
    localStorage.setItem("customer", JSON.stringify(customer));
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

function registerCustomer(event) {
    event.preventDefault();

    if (customer !== null) {
        alert("An account is already registered in this browser.");
        return;
    }

    let name = document.getElementById("customerName").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value;
    let amount = Number(document.getElementById("initialDeposit").value);

    if (amount < 0 || !Number.isFinite(amount)) {
        alert("Enter a valid initial deposit.");
        return;
    }

    customer = {
        accountNumber: Math.floor(1000000000 + Math.random() * 9000000000),
        name: name,
        email: email,
        mobile: mobile,
        balance: amount
    };

    transactions = [];

    if (amount > 0) {
        transactions.push({
            id: Date.now(),
            type: "Initial Deposit",
            amount: amount,
            date: new Date().toLocaleString()
        });
    }

    saveData();
    alert("Bank Account Created Successfully!");
    event.target.reset();
    updateDashboard();
}

function depositMoney(event) {
    event.preventDefault();

    if (customer === null) {
        alert("Please create an account first.");
        return;
    }

    let amount = Number(document.getElementById("depositAmount").value);

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid amount.");
        return;
    }

    customer.balance += amount;

    transactions.push({
        id: Date.now(),
        type: "Deposit",
        amount: amount,
        date: new Date().toLocaleString()
    });

    saveData();
    alert("Money Deposited Successfully!");
    event.target.reset();
    updateDashboard();
}

function withdrawMoney(event) {
    event.preventDefault();

    if (customer === null) {
        alert("Please create an account first.");
        return;
    }

    let amount = Number(document.getElementById("withdrawAmount").value);

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid amount.");
        return;
    }

    if (amount > customer.balance) {
        alert("Insufficient Balance!");
        return;
    }

    customer.balance -= amount;

    transactions.push({
        id: Date.now(),
        type: "Withdraw",
        amount: amount,
        date: new Date().toLocaleString()
    });

    saveData();
    alert("Money Withdrawn Successfully!");
    event.target.reset();
    updateDashboard();
}

function updateDashboard() {
    if (customer === null) {
        document.getElementById("customerCount").innerText = "0";
        document.getElementById("accountNumber").innerText = "Not Created";
        document.getElementById("balance").innerText = "₹0";
    } else {
        document.getElementById("customerCount").innerText = "1";
        document.getElementById("accountNumber").innerText = customer.accountNumber;
        document.getElementById("balance").innerText = "₹" + customer.balance.toFixed(2);
    }

    displayTransactions();
}

function displayTransactions() {
    let list = document.getElementById("transactionList");
    list.innerHTML = "";

    if (transactions.length === 0) {
        list.innerHTML = `
            <tr>
                <td colspan="4" class="text-center">No transactions available.</td>
            </tr>
        `;
        return;
    }

    transactions.forEach(function(transaction) {
        let row = document.createElement("tr");
        let values = [
            transaction.id,
            transaction.type,
            "₹" + Number(transaction.amount).toFixed(2),
            transaction.date
        ];

        values.forEach(function(value) {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        list.appendChild(row);
    });
}

function contactUs(event) {
    event.preventDefault();
    alert("Your message has been submitted successfully!");
    event.target.reset();
}

updateDashboard();
