import React, { useState, useEffect } from "react";
import "./DragDropList.css"; 

function DragDropList() {
  // ✅ Τα αρχικά στοιχεία της λίστας μας
  const [tasks, setTasks] = useState([
    "Do homework",
    "Drink water",
    "Feed the cat",
    "Read a book",
    "Go for a walk"
  ]);

  // ✅ Όταν ανοίγει η εφαρμογή, διαβάζουμε τη λίστα από το localStorage (αν υπάρχει)
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  // ✅ Όποτε αλλάζει η λίστα, την αποθηκεύουμε στο localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ✅ Όταν αρχίζουμε να τραβάμε ένα στοιχείο
  const handleDragStart = (e, index) => {
    e.dataTransfer.setData("index", index);
  };

  // ✅ Όταν το αφήνουμε σε νέα θέση
  const handleDrop = (e, index) => {
    const draggedIndex = e.dataTransfer.getData("index");
    const newTasks = [...tasks];
    const [draggedItem] = newTasks.splice(draggedIndex, 1);
    newTasks.splice(index, 0, draggedItem);
    setTasks(newTasks);
  };

  // ✅ Εμποδίζει το default (ώστε να λειτουργεί το drop)
  const handleDragOver = (e) => e.preventDefault();

  return (
    <div className="container">
      <h2>🧩 Drag & Drop To-Do List</h2>
      <ul>
        {tasks.map((task, index) => (
          <li
            key={index}
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDrop={(e) => handleDrop(e, index)}
            onDragOver={handleDragOver}
          >
            {task}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DragDropList;
