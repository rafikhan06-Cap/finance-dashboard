import React from 'react'

function SummaryCard({title, amount}) {
    
    function getClass(){
        if(title === "Balance") return "card balance"
        if(title === "Income") return "card income"
        if(title === "Expense") return "card expense"
        return "card"
    }

return (
    <div className={getClass()}>
        <h4>{title}</h4>
        <p>₹ {amount}</p>
    </div>
)
}

export default SummaryCard
