let total = 0;

function addExpense() {
    const name = document.getElementById("expenseName").value;
    const amount = document.getElementById("expenseAmount").value;
    const category = document.getElementById("expenseCategory").value;

    if (name === "" || amount === "" || category === "") {
        alert("Please fill all fields");
        return;
    }

    const expenseList = document.getElementById("expenseList");

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${category}</td>
        <td>${amount}</td>
        <td><button class="delete-btn" onclick="deleteExpense(this, ${amount})">Delete</button></td>
    `;

    expenseList.appendChild(row);

    total += parseFloat(amount);
    document.getElementById("totalAmount").innerText = total;

    // Clear input fields
    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
    document.getElementById("expenseCategory").value = "";
}

function deleteExpense(button, amount) {
    const row = button.parentElement.parentElement;
    row.remove();

    total -= parseFloat(amount);
    document.getElementById("totalAmount").innerText = total;
}
