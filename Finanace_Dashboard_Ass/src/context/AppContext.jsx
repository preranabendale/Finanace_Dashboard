import React, { createContext, useState } from "react";
import { transactionsData } from "../data/Data";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
 
  const [role, setRole] = useState("Admin");

 
  const [transactions, setTransactions] = useState(transactionsData);


  const [darkMode, setDarkMode] = useState(false);


  const addTransaction = (tx) => {
    setTransactions([...transactions, { ...tx, id: Date.now() }]);
  };

 
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((tx) => tx.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        transactions,
        addTransaction,
        deleteTransaction,
        darkMode,
        setDarkMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};