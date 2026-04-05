import { useSelector } from "react-redux";

function Insights() {
    const transactions = useSelector(
        (state) => state.transactions.list
);

const totalTransactions = transactions.length;

const expenseData = transactions.filter(
    (t) => t.type === "expense"
);

const categoryMap = {};

    expenseData.forEach((t) => {
    categoryMap[t.category] =
    (categoryMap[t.category] || 0) + t.amount;
});

    let maxCategory = "N/A";
    let maxAmount = 0;

for (let category in categoryMap) {
    if (categoryMap[category] > maxAmount) {
    maxAmount = categoryMap[category];
    maxCategory = category;
    }
}

    const monthlyData = {};

    transactions.forEach((t) => {
        const month = new Date(t.date).toLocaleString("default", {
        month: "short",
        });

        if (!monthlyData[month]) {
        monthlyData[month] = 0;
        }

        if (t.type === "income") {
        monthlyData[month] += t.amount;
        } else {
        monthlyData[month] -= t.amount;
        }
    });

    // 🔹 4. Category Breakdown (All transactions)
    const categoryBreakdown = {};

    transactions.forEach((t) => {
        categoryBreakdown[t.category] =
        (categoryBreakdown[t.category] || 0) + t.amount;
    });

    return (
        <div className="insights">
        <h2>Insights</h2>

        {/* 🔹 Summary */}
        <div className="insights-summary">
            <p>
            🔥 <strong>Top Spending:</strong> {maxCategory} (₹ {maxAmount})
            </p>

            <p>
            📊 <strong>Total Transactions:</strong> {totalTransactions}
            </p>
        </div>

        <div className="monthly-section">
            <h3>Monthly Overview</h3>

            {Object.entries(monthlyData).map(([month, value]) => (
            <p key={month}>
                {month}: ₹ {value}
            </p>
            ))}
        </div>

        <div className="category-section">
            <h3>Category Breakdown</h3>

            {Object.entries(categoryBreakdown).map(
            ([category, amount]) => (
                <p key={category}>
                {category}: ₹ {amount}
                </p>
            )
            )}
        </div>
        </div>
    );
    }

    export default Insights;