import React from "react";
import { Draggable } from "@hello-pangea/dnd";

const Card = ({ card, index }) => {
  return (
    <Draggable draggableId={card.cardId} index={index}>
      {(provided, snapshot) => {
        // Dynamic Style for Dragging
        const style = {
          ...styles.cardContainer,
          ...provided.draggableProps.style,
          // Add a subtle lift effect when dragging
          boxShadow: snapshot.isDragging 
            ? "0px 20px 30px rgba(0,0,0,0.15)" // High shadow when dragging
            : "0px 4px 12px rgba(0,0,0,0.05)", // Soft shadow normally
          transform: snapshot.isDragging 
            ? `${provided.draggableProps.style?.transform} rotate(3deg)` 
            : provided.draggableProps.style?.transform,
        };

        return (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            style={style}
          >
            {/* Visual Tag Mock */}
            <div style={styles.tag}>Design</div>

            <h4 style={styles.cardTitle}>{card.title}</h4>
            
            {card.description && (
              <p style={styles.cardDesc}>{card.description}</p>
            )}
            
            <div style={styles.cardFooter}>
               {/* Mock Date if available */}
               <span style={styles.date}>
                {card.dueDate ? new Date(card.dueDate).toLocaleDateString() : ""}
              </span>

              {/* Initials Avatar */}
              <div style={styles.avatar}>NM</div>
            </div>
          </div>
        );
      }}
    </Draggable>
  );
};

const styles = {
  cardContainer: {
    backgroundColor: "#FFFFFF",   // Pure White
    borderRadius: "20px",         // High rounding
    padding: "20px",              // More padding
    marginBottom: "15px",         // Space between cards
    cursor: "grab",
    border: "none",               // No border
    position: "relative",
  },
  tag: {
    backgroundColor: "#F4F7FE",   // Light Blue/Gray Tag
    color: "#A3AED0",             // Soft Gray Text
    fontSize: "10px",
    fontWeight: "700",
    padding: "4px 12px",
    borderRadius: "12px",
    display: "inline-block",
    marginBottom: "12px",
    textTransform: "uppercase",
  },
  cardTitle: {
    margin: "0 0 10px 0",
    fontSize: "16px",
    fontWeight: "700",
    color: "#2B3674",             // Dark Navy
  },
  cardDesc: {
    margin: "0 0 15px 0",
    fontSize: "13px",
    color: "#A3AED0",             // Soft Gray
    lineHeight: "1.5"
  },
  cardFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "10px"
  },
  date: {
    fontSize: "11px",
    color: "#A3AED0",
    fontWeight: "500"
  },
  avatar: {
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    backgroundColor: "#4318FF",   // Blurple
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "10px",
    fontWeight: "bold",
    border: "2px solid #ffffff",  // White border for pop
  }
};

export default Card;