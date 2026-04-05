import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useState } from 'react'
import { addTransaction, deleteTransaction } from '../transactions/transactionSlice'

function Transactions() {
    const dispatch = useDispatch()
    
    const transactions = useSelector((state) => state.transactions.list)
    const role = useSelector((state) => state.ui.role)

    const[search, setSearch] = useState("")
    const[type, setType] = useState("all")
    const[sort, setSort] = useState("latest")

    const[form, setForm] = useState({
        title: "",
        amount: "",
        type: "income",
        date: "",
    })
    
    const handleChange = (e) =>{
        setForm({
            ...form, [e.target.name]: e.target.value,
        })
    }
    
    const handleSubmit =(e) =>{
        e.preventDefault()
        if(!form.title || !form.amount || !form.date) return
        
        dispatch(
            addTransaction({
                ...form, id: Date.now().toString(), amount: Number(form.amount),
            })
        )
        setForm({
            title: "",
            amount: "",
            type: "income",
            date: "",
        })
    }

    const filteredData = transactions.filter((f) => f.title.toLowerCase().includes(search.toLowerCase())
)
.filter((f) => type === "all" ? true : f.type === type)

    const sortedData = [...filteredData].sort((a,b) => {
        if(sort === "latest"){
            return new Date(b.date) - new Date(a.date)
        }else{
            return new Date(a.date) - new Date(b.date)
        }
    })

    return (
    <div className='transactions'>
        <h2>Transactions</h2>

        <div className="controls">
            <input type="text" placeholder='Search...' value={search} onChange={(e) => setSearch(e.target.value)} />

            <select onChange={(e) => setType(e.target.value)}>
                <option value="all">All</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
            </select>

            <select onChange={(e) => setSort(e.target.value)}>
                <option value="latests">Latest</option>
                <option value="oldest">Oldest</option>
            </select>
        </div>

        {role === "admin" && (
            <form onSubmit={handleSubmit} className='form'>
                <input name='title' placeholder='Title' value={form.title} onChange={handleChange} />
                <input name='amount' placeholder='Amount' value={form.amount} onChange={handleChange} />
                <input type='date' name='date' value={form.date} onChange={handleChange} />

                <select name='type' value={form.type} onChange={handleChange}>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>
                <button type='submit'>Add Transaction</button>
            </form>
        )}

        <table>
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Amount</th>
                    <th>Type</th>
                    <th>Date</th>
                    {role === "admin" && <th>Action</th>}
                </tr>
            </thead>

            <tbody>
                {sortedData.map((d) => (
                    <tr key={d.id}>
                        <td>{d.title}</td>
                        <td>{d.amount}</td>
                        <td>{d.type}</td>
                        <td>{d.date}</td>
                        {role === "admin" && (
                            <td>
                                <button onClick={() => dispatch(deleteTransaction(d.id))}>
                                    Delete
                                </button>
                            </td>
                        )}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
)
}

export default Transactions