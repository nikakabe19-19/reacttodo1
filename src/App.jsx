import { useState } from "react";
import "./App.scss";
import imageSummer from "./assets/summer.png";
function App() {
  const [note, setNote] = useState("");
  const [task, setTask] = useState([]);
  return (
    <>
      <div className="main_div">
        <div className="todo_box">
          <h1>TODO</h1>
        </div>
        <div className="main_box">
          <div className="image">
            <img className="image" src={imageSummer} alt="" />
          </div>
          <div className="second_main">
            <div className="first_box">
              <input
                className="first_box"
                type="text"
                placeholder="note"
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                }}
              ></input>
            </div>
            <button
              className="btn"
              onClick={(e) => {
                if (note.trim() === "") return;
                setTask([...task, note]);
                setNote("");
              }}
            >
              +
            </button>
          </div>
          <div className="task">
            {task.map((task, index) => (
              <div className="box_1" key={index}>
                {task}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
