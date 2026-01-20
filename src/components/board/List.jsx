import React, { useState } from "react";
import { Droppable } from "@hello-pangea/dnd";
import Card from "./Card";

const List = ({ list, addCard }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [cardTitle, setCardTitle] = useState("");

  const handleAddCard = () => {
    if (!cardTitle.trim()) return;
    addCard(list.listId, cardTitle); // Calls the function in Board.jsx
    setCardTitle("");
    setIsAdding(false);
  };

  return (
    <div style={styles.listContainer}>
      <div style={styles.listHeader}>
        <h3 style={styles.listTitle}>{list.title}</h3>
        <span style={styles.menuIcon}>...</span>
      </div>

      <Droppable droppableId={list.listId}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            style={{
              ...styles.cardArea,
              // Remove background color change on drag over for cleaner look, 
              // or use a very subtle one.
              backgroundColor: "transparent"
            }}
          >
            {/* Safe check: list.cards might be empty */}
            {list.cards?.map((card, index) => (
              <Card key={card.cardId} card={card} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      {/* --- ADD CARD SECTION --- */}
      {!isAdding ? (
        <button style={styles.addCardBtn} onClick={() => setIsAdding(true)}>
          + Add Task
        </button>
      ) : (
        <div style={styles.addCardForm}>
          <textarea
            autoFocus
            placeholder="Enter a title..."
            style={styles.textArea}
            value={cardTitle}
            onChange={(e) => setCardTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddCard();
              }
            }}
          />
          <div style={styles.controls}>
            <button style={styles.confirmBtn} onClick={handleAddCard}>Add</button>
            <button style={styles.cancelBtn} onClick={() => setIsAdding(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  listContainer: {
    backgroundColor: "transparent", // Clean transparency (was gray)
    width: "300px",                 // Slightly wider for modern feel
    padding: "10px",
    flexShrink: 0,
    maxHeight: "100%",
    display: "flex",
    flexDirection: "column",
  },
  listHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    padding: "0 5px",
  },
  listTitle: { 
    margin: 0, 
    fontSize: "18px", 
    fontWeight: "700",
    color: "#2B3674" // Dark Navy Blue
  },
  menuIcon: {
    color: "#A3AED0",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "20px"
  },
  cardArea: {
    flexGrow: 1,
    overflowY: "auto",
    minHeight: "50px",
    marginBottom: "15px",
    display: "flex",
    flexDirection: "column",
    gap: "15px", // Spacing between cards (replaces margin-bottom in cards)
    paddingRight: "5px" // Room for scrollbar
  },
  // Modern Button Style
  addCardBtn: {
    backgroundColor: "#E9EDF7", // Very light purple/gray
    color: "#4318FF",           // Blurple Text
    border: "none",
    cursor: "pointer",
    padding: "12px",
    borderRadius: "15px",       // Rounded
    width: "100%",
    fontWeight: "600",
    fontSize: "14px",
    transition: "background-color 0.2s",
  },
  addCardForm: {
    backgroundColor: "#FFFFFF",
    padding: "15px",
    borderRadius: "20px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.05)",
  },
  textArea: {
    width: "100%",
    border: "1px solid #E9EDF7",
    borderRadius: "10px",
    padding: "12px",
    marginBottom: "12px",
    resize: "none",
    minHeight: "60px",
    fontFamily: "inherit",
    boxSizing: "border-box",
    outline: "none",
    backgroundColor: "#F4F7FE",
  },
  controls: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  confirmBtn: {
    backgroundColor: "#4318FF",
    color: "white",
    border: "none",
    padding: "8px 20px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  cancelBtn: {
    backgroundColor: "transparent",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    color: "#A3AED0",
    fontWeight: "600",
  }
};

export default List;