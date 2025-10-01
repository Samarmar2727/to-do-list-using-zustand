# 📝 Todo App with Zustand

A simple Todo application built with **React + TypeScript + Zustand** for state management.  
This project demonstrates how to use Zustand with **middleware** like `persist` and `devtools`.

---

## 🚀 Features

- Add, edit, delete, and complete tasks.
- Persist tasks in **localStorage** (data remains after refresh).
- Zustand **devtools integration** for debugging.
- Clean and minimal UI with inline styling.

---

## 🛠️ Tech Stack

- **React 19**
- **TypeScript**
- **Zustand 5** (with `persist` & `devtools` middleware)

---

## 📚 What I Learned

- Basics of **Zustand** store creation.
- How to use **persist** middleware for `localStorage`.
- Integrating **devtools** to inspect state changes.
- Using **`useShallow`** for optimizing component re-renders.
- Practicing **state management** in React beyond `useState` .

## 🔍 Optimization Notes

To improve performance and avoid unnecessary re-renders, I used **`useShallow`** from Zustand 5.  
This allows selecting multiple state values at once while ensuring components only re-render when their values actually change.

## 📦 Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/Samarmar2727/to-do-list-using-zustand.git
cd to-do-list-using-zustand
npm install
```
