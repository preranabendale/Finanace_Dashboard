// src/pages/Transactions.jsx
import React, { useContext, useState } from "react";
import TransactionTable from "../components/TransactionTable";
import AddTransactionModal from "../components/AddTransactionModal";
import { AppContext } from "../context/AppContext";

const Transactions = () => {
  const { role, transactions, addTransaction, deleteTransaction, setTransactions } = useContext(AppContext);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editTx, setEditTx] = useState(null); 

  const handleEdit = (tx) => {
    setEditTx(tx);
    setIsModalOpen(true);
  };

 
  const updateTransaction = (updatedTx) => {
    const updatedTransactions = transactions.map((tx) =>
      tx.id === updatedTx.id ? updatedTx : tx
    );
    setTransactions(updatedTransactions); 
    setEditTx(null); 
    setIsModalOpen(false); 
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Transactions</h1>

      
      {role === "Admin" && (
        <button
          onClick={() => {
            setEditTx(null); 
            setIsModalOpen(true);
          }}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition mb-4"
        >
          Add Transaction
        </button>
      )}

      {/* Transaction Table */}
      <TransactionTable
        transactions={transactions}
        role={role}
        deleteTransaction={deleteTransaction}
        editTransaction={handleEdit} 
      />

     
      {role === "Admin" && (
        <AddTransactionModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditTx(null);
          }}
          addTransaction={addTransaction}
          editTx={editTx} 
          updateTransaction={updateTransaction} 
        />
      )}
    </div>
  );
};

export default Transactions;