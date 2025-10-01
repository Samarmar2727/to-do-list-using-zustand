import InputTask from "./components/InputTask";
import TodoList from "./components/TodoList"; 

export default function App() {
  return (
    <div
      style={{
        display: "flex",          
        justifyContent: "center", 
        alignItems: "center",
         width: "100%", 
        minHeight: "100vh",      
        backgroundColor: "#eef2f7",
      }}
    >
      <div
        style={{
          width: "500px",
          padding: "20px",
          borderRadius: "12px",
          backgroundColor: "#f9f9f9",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "navy",
            marginBottom: "20px",
            fontFamily: "Arial, sans-serif",
          }}
        >
          Todo App 📝
        </h1>

        <InputTask />
        <div style={{ marginTop: "20px" }}>
          <TodoList />
        </div>
      </div>
    </div>
  );
}
