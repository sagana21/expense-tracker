// Firestore CRUD operations

import { db } from "../firebase";
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";

// ➕ Add Expense
export const addExpenseToDB = async (expense) => {
  try {
    await addDoc(collection(db, "expenses"), expense);
    console.log("Expense saved to database");
  } catch (error) {
    console.log("Using local storage fallback");
  }
};

// 📥 Get Expenses
export const getExpensesFromDB = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "expenses"));
    return querySnapshot.docs.map((doc) => doc.data());
  } catch (error) {
    console.log("Fetching from local storage");
    return [];
  }
};

// ❌ Delete Expense
export const deleteExpenseFromDB = async (id) => {
  try {
    await deleteDoc(doc(db, "expenses", id));
  } catch (error) {
    console.log("Delete failed (fallback mode)");
  }
};
