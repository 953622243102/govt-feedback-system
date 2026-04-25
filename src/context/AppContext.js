import React, { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [district, setDistrict] = useState("");
  const [city, setCity]         = useState("");
  const [problems, setProblems] = useState([]);

  function addProblem(description, createdBy) {
    setProblems((prev) => [
      {
        id:          Date.now(),
        description,
        district,
        city,
        status:    "Pending",
        createdBy,
        createdAt: new Date().toLocaleString(),
        feedback:  null,
      },
      ...prev,
    ]);
  }

  // MP only: Pending → Viewed
  function mpMarkViewed(id) {
    setProblems((prev) =>
      prev.map((p) =>
        p.id === id && p.status === "Pending" ? { ...p, status: "Viewed" } : p
      )
    );
  }

  // User only: submit feedback once problem is Viewed
  function submitFeedback(id, rating, comment) {
    setProblems((prev) =>
      prev.map((p) =>
        p.id === id && p.status === "Viewed" && p.feedback === null
          ? { ...p, feedback: { rating, comment, submittedAt: new Date().toLocaleString() } }
          : p
      )
    );
  }

  // CM only: delete any problem
  function deleteProblem(id) {
    setProblems((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <AppContext.Provider
      value={{ district, setDistrict, city, setCity, problems, addProblem, mpMarkViewed, submitFeedback, deleteProblem }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
