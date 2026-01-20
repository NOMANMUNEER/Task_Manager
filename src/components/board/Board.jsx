import React, { useState } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import List from "./List";

const initialData = {
  boardId: "board-001",
  title: "TaskFlow Development",
  lists: [
    {
      listId: "list-1",
      title: "To Do",
      cards: [
        { cardId: "c1", title: "Setup React Repo", description: "Initialize Vite project", dueDate: "2023-10-25" },
        { cardId: "c2", title: "Design DB Schema", description: "Define Mongoose models", dueDate: "2023-10-26" }
      ]
    },
    {
      listId: "list-2",
      title: "In Progress",
      cards: [
        { cardId: "c3", title: "Build Board Component", description: "Create React components", dueDate: "2023-10-27" }
      ]
    },
    {
      listId: "list-3",
      title: "Done",
      cards: []
    }
  ]
};

const Board = () => {
  const [data, setData] = useState(initialData);
  const [isAddingList, setIsAddingList] = useState(false);
  const [newListTitle, setNewListTitle] = useState("");

  // --- DRAG AND DROP LOGIC ---
  const onDragEnd = (result) => {
    const { destination, source } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const newLists = [...data.lists];
    const sourceListIndex = newLists.findIndex(list => list.listId === source.droppableId);
    const destListIndex = newLists.findIndex(list => list.listId === destination.droppableId);
    const sourceList = newLists[sourceListIndex];
    const destList = newLists[destListIndex];
    const [movedCard] = sourceList.cards.splice(source.index, 1);
    destList.cards.splice(destination.index, 0, movedCard);
    setData({ ...data, lists: newLists });
  };

  // --- ADD LIST LOGIC ---
  const handleAddList = () => {
    if (!newListTitle.trim()) return;
    const newList = {
      listId: `list-${Date.now()}`,
      title: newListTitle,
      cards: []
    };
    setData({ ...data, lists: [...data.lists, newList] });
    setNewListTitle("");
    setIsAddingList(false);
  };

  // --- ADD CARD LOGIC ---
  const addCard = (listId, cardTitle) => {
    const newLists = data.lists.map(list => {
      if (list.listId === listId) {
        return {
          ...list,
          cards: [
            ...list.cards,
            {
              cardId: `card-${Date.now()}`,
              title: cardTitle,
              description: "",
              dueDate: null
            }
          ]
        };
      }
      return list;
    });
    setData({ ...data, lists: newLists });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div style={styles.boardContainer}>
        {/* Header */}
        <div style={styles.boardHeader}>
          <h2 style={styles.headerTitle}>{data.title}</h2>
          <div style={styles.headerTools}>
            <button style={styles.filterBtn}>Filter</button> 
          </div>
        </div>
        
        {/* Scrollable List Area */}
        <div style={styles.listsWrapper}>
          {data.lists.map((list) => (
            <List key={list.listId} list={list} addCard={addCard} />
          ))}

          {/* ADD LIST SECTION */}
          <div style={styles.addListContainer}>
            {!isAddingList ? (
              <button style={styles.addListBtn} onClick={() => setIsAddingList(true)}>
                + Add New List
              </button>
            ) : (
              <div style={styles.addListForm}>
                <input 
                  autoFocus
                  type="text"
                  placeholder="List Title..."
                  style={styles.input}
                  value={newListTitle}
                  onChange={(e) => setNewListTitle(e.target.value)}
                />
                <div style={styles.controls}>
                  <button style={styles.confirmBtn} onClick={handleAddList}>Add</button>
                  <button style={styles.cancelBtn} onClick={() => setIsAddingList(false)}>Cancel</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DragDropContext>
  );
};

const styles = {
  boardContainer: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#F4F7FE",
    fontFamily: "'Segoe UI', Roboto, sans-serif",
    overflow: "hidden", // Prevent scroll on the container itself
  },
  boardHeader: {
    padding: "30px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexShrink: 0, // Prevent header from shrinking
  },
  headerTitle: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "700",
    color: "#2B3674",
  },
  headerTools: {
    display: "flex",
    gap: "10px",
  },
  filterBtn: {
    backgroundColor: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "10px",
    color: "#A3AED0",
    cursor: "pointer",
    fontWeight: "bold",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.05)",
  },
  listsWrapper: {
    display: "flex",
    flexGrow: 1, // Fills remaining height automatically
    overflowX: "auto", // Enables horizontal scrolling
    overflowY: "hidden", // Hides vertical scroll
    padding: "0 40px 20px 40px", // Bottom padding for scrollbar room
    alignItems: "flex-start",
    gap: "25px",
    boxSizing: "border-box",
  },
  // ADD LIST STYLES
  addListContainer: {
    minWidth: "300px", // Fixed width
    flexShrink: 0,     // CRITICAL: Prevents it from getting squashed
    marginRight: "10px",
  },
  addListBtn: {
    width: "100%",
    backgroundColor: "#ffffff",
    color: "#4318FF",
    padding: "18px",
    borderRadius: "20px",
    cursor: "pointer",
    border: "none",
    textAlign: "center",
    fontWeight: "700",
    fontSize: "15px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.05)",
    transition: "all 0.2s",
  },
  addListForm: {
    backgroundColor: "#fff",
    borderRadius: "20px",
    padding: "15px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.05)",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "10px",
    borderRadius: "10px",
    border: "1px solid #E9EDF7",
    backgroundColor: "#F4F7FE",
    boxSizing: "border-box", 
    outline: "none",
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
    color: "#A3AED0",
    fontWeight: "bold",
  }
};

export default Board;