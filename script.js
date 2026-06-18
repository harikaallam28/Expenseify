let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let budget = Number(localStorage.getItem("budget")) || 20000;
let chart;

// Initial Load
window.onload = function () {

    const budgetInput = document.getElementById("budgetInput");

    if (budgetInput) {
        budgetInput.value = budget;
    }

    const dateInput = document.getElementById("date");

    if (dateInput) {
        dateInput.value =
            new Date().toISOString().slice(0, 16);
    }

    displayExpenses();
};

// Save Budget
function saveBudget() {

    const budgetInput =
        document.getElementById("budgetInput");

    budget = Number(budgetInput.value);

    if (!budget || budget <= 0) {
        alert("Please enter a valid budget");
        return;
    }

    localStorage.setItem("budget", budget);

    displayExpenses();

    alert("Budget Updated Successfully!");
}

// Add Expense
function addExpense() {

    let title =
        document.getElementById("title").value;

    let category =
        document.getElementById("category").value;

    let amount =
        document.getElementById("amount").value;

    let date =
        document.getElementById("date").value;

    if (
        title === "" ||
        amount === "" ||
        date === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    let expense = {
        title,
        category,
        amount: Number(amount),
        date
    };

    expenses.push(expense);

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";

    document.getElementById("date").value =
        new Date().toISOString().slice(0, 16);

    displayExpenses();
}

// Delete Expense
function deleteExpense(index) {

    if (
        confirm("Delete this expense?")
    ) {

        expenses.splice(index, 1);

        localStorage.setItem(
            "expenses",
            JSON.stringify(expenses)
        );

        displayExpenses();
    }
}

// Format Date
function formatDate(date) {

    return new Date(date)
        .toLocaleString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }
        );
}

// Display Expenses
function displayExpenses() {

    let expenseList =
        document.getElementById("expenseList");

    expenseList.innerHTML = "";

    let total = 0;

    let highestExpense = 0;

    expenses.forEach(
        (expense, index) => {

            total += expense.amount;

            if (
                expense.amount >
                highestExpense
            ) {
                highestExpense =
                    expense.amount;
            }

            expenseList.innerHTML += `
            <tr>
                <td>${expense.title}</td>
                <td>${expense.category}</td>
                <td>₹${expense.amount}</td>
                <td>${formatDate(expense.date)}</td>
                <td>
                    <button
                    class="delete-btn"
                    onclick="deleteExpense(${index})">
                    Delete
                    </button>
                </td>
            </tr>
            `;
        }
    );

    // Total Expense
    document.getElementById(
        "totalExpense"
    ).innerText =
        "₹" + total;

    // Remaining
    let remaining =
        budget - total;

    document.getElementById(
        "remaining"
    ).innerText =
        "₹" + remaining;

    // Budget Card
    const budgetCard =
        document.getElementById(
            "budgetAmount"
        );

    if (budgetCard) {
        budgetCard.innerText =
            "₹" + budget;
    }

    // Progress
    let percent =
        Math.min(
            (total / budget) * 100,
            100
        );

    const progressBar =
        document.getElementById(
            "progressBar"
        );

    progressBar.style.width =
        percent + "%";

    if (percent < 50) {

        progressBar.style.background =
            "#1DB954";

    } else if (percent < 80) {

        progressBar.style.background =
            "#FFD700";

    } else {

        progressBar.style.background =
            "#FF4D4D";
    }

    // Analytics
    const highest =
        document.getElementById(
            "highestExpense"
        );

    if (highest) {
        highest.innerText =
            "₹" + highestExpense;
    }

    const transactions =
        document.getElementById(
            "transactions"
        );

    if (transactions) {
        transactions.innerText =
            expenses.length;
    }

    updateChart();
}

// Update Pie Chart
function updateChart() {

    let food = 0;
    let travel = 0;
    let shopping = 0;
    let entertainment = 0;
    let others = 0;

    expenses.forEach(expense => {

        switch (
            expense.category
        ) {

            case "Food":
                food += expense.amount;
                break;

            case "Travel":
                travel += expense.amount;
                break;

            case "Shopping":
                shopping += expense.amount;
                break;

            case "Entertainment":
                entertainment += expense.amount;
                break;

            default:
                others += expense.amount;
        }
    });

    const ctx =
        document.getElementById(
            "expenseChart"
        );

    if (!ctx) return;

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {

        type: "pie",

        data: {

            labels: [
                "Food",
                "Travel",
                "Shopping",
                "Entertainment",
                "Others"
            ],

            datasets: [{
                data: [
                    food,
                    travel,
                    shopping,
                    entertainment,
                    others
                ],

                backgroundColor: [
                   "#1DB954",
                   "#FFB300",
                   "#03A9F4",
                   "#FF5252",
                   "#9C27B0"
         ],
borderColor:"#121212",
borderWidth:3
            }]
        },

        options: {

            responsive: true,

            maintainAspectRatio: true,

            plugins: {

                legend: {

                    labels: {
                        color: "white"
                    }
                }
            }
        }
    });
}