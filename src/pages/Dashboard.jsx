import React from 'react'
import { useSelector } from 'react-redux'
import SummaryCard from '../components/SummaryCard'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { data } from 'react-router-dom'

function Dashboard() {
    const transactions = useSelector((state) => state.transactions.list)

    const income = transactions.filter((f) => f.type === "income")
    .reduce((acc, f) => acc + f.amount, 0)

    const expense = transactions.filter((e) => e.type === "expense")
    .reduce((acc, e) => acc + e.amount, 0)

    const balance = income - expense

    const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
);

let runningBalance = 0;

const chartData = sortedTransactions.map((t) => {
    runningBalance += t.type === "income" ? t.amount : -t.amount;
    return {
        date: new Date(t.date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
    }),
    balance: runningBalance,
};
});
    
    const totalTransaction = transactions.length

    return (
    <div className='dashboard'>
        <h2>Dashboard</h2>
        <p>Your financial overview at a glance</p>
        <div className='card-container'>
        <SummaryCard title='Balance' amount={balance}/>
        <SummaryCard title='Income' amount={income}/>
        <SummaryCard title='Expense' amount={expense}/>
        <SummaryCard title="Transaction" amount={totalTransaction}/>
        </div>

        <div className="chart-container">
        <LineChart width={600} height={300} data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{fontSize: 12, fill: "#64748b"}}/>
            <YAxis tick={{ fontSize: 12, fill: "#64748b" }}/>
            <Tooltip  />
            <Line
                type="monotone"
                dataKey="balance"
                stroke="#153364"
                strokeWidth={3}
                dot={{ r: 4 }}
            />
        </LineChart>
        </div>
    </div>

    
)
}

export default Dashboard