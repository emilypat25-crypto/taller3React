import { useReducer, useState } from "react";

const reducer = (state, action) => {
    switch (action.type) {
        case "add":
            return [...state, { id: Date.now(), text: action.payload }];
        case "remove":
            return state.filter((task) => task.id !== action.id);
        case "clear":
            return [];
        default:
            return state;
    }
};

export const UseReducerDemo = () => {
    const [tasks, dispatch] = useReducer(reducer, []);
    const [text, setText] = useState("");

    const handleAdd = () => {
        if (!text.trim()) return;
        dispatch({ type: "add", payload: text.trim() });
        setText("");
    };

    return (
        <div style={{
            border: "1px solid #e0e0e0",
            borderRadius: "12px",
            padding: "24px",
            backgroundColor: "#fff",
            minWidth: "280px",
            maxWidth: "400px",
            fontFamily: "sans-serif",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
        }}>

            {/* Título igual al estilo de los otros hooks */}
            <h3 style={{
                margin: "0 0 16px 0",
                fontSize: "18px",
                fontWeight: "600",
                color: "#111",
                display: "flex",
                alignItems: "center",
                gap: "8px"
            }}>
                📋 useReducer
            </h3>

            {/* Contador de tareas como valor destacado */}
            <div style={{
                fontSize: "48px",
                fontWeight: "700",
                color: "#1565C0",
                textAlign: "center",
                lineHeight: 1,
                marginBottom: "4px"
            }}>
                {tasks.length}
            </div>
            <p style={{
                textAlign: "center",
                color: "#555",
                margin: "0 0 20px 0",
                fontSize: "14px"
            }}>
                Tareas activas
            </p>

            {/* Input */}
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAdd()}
                placeholder="Nueva tarea..."
                style={{
                    width: "100%",
                    padding: "8px 12px",
                    border: "1px solid #ccc",
                    borderRadius: "6px",
                    fontSize: "14px",
                    marginBottom: "12px",
                    boxSizing: "border-box",
                    outline: "none"
                }}
            />

            {/* Botones */}
            <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
                <button
                    onClick={handleAdd}
                    disabled={!text.trim()}
                    style={{
                        flex: 1,
                        padding: "8px 0",
                        backgroundColor: text.trim() ? "#1565C0" : "#90a4ae",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        fontWeight: "700",
                        fontSize: "13px",
                        cursor: text.trim() ? "pointer" : "not-allowed",
                        letterSpacing: "0.5px"
                    }}
                >
                    AGREGAR
                </button>

                <button
                    onClick={() => dispatch({ type: "clear" })}
                    disabled={tasks.length === 0}
                    style={{
                        flex: 1,
                        padding: "8px 0",
                        backgroundColor: "#fff",
                        color: tasks.length === 0 ? "#aaa" : "#1565C0",
                        border: `1px solid ${tasks.length === 0 ? "#ddd" : "#1565C0"}`,
                        borderRadius: "6px",
                        fontWeight: "700",
                        fontSize: "13px",
                        cursor: tasks.length === 0 ? "not-allowed" : "pointer",
                        letterSpacing: "0.5px"
                    }}
                >
                    LIMPIAR
                </button>
            </div>

            {/* Lista de tareas */}
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {tasks.map((task) => (
                    <li
                        key={task.id}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "8px 4px",
                            borderBottom: "1px solid #f0f0f0",
                            fontSize: "14px",
                            color: "#333"
                        }}
                    >
                        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <span style={{ color: "#1565C0" }}>•</span>
                            {task.text}
                        </span>
                        <button
                            onClick={() => dispatch({ type: "remove", id: task.id })}
                            style={{
                                background: "none",
                                border: "none",
                                cursor: "pointer",
                                fontSize: "14px",
                                padding: "2px 6px",
                                borderRadius: "4px",
                                color: "#e53935"
                            }}
                        >
                            ❌
                        </button>
                    </li>
                ))}
            </ul>

        </div>
    );
};