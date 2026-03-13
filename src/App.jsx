import { useState } from "react";
import "./App.css";

const initialFriends = [
  { name: "Clark", balance: -7 },
  { name: "Sarah", balance: 20 },
  { name: "Antony", balance: 0 },
];

function App() {
  const [show, setShow] = useState(false);
  const [friends, setFriends] = useState(initialFriends);
  const [curSelected, setCurSelected] = useState(null);

  function handleAddFriend() {
    setShow((show) => !show);
  }

  return (
    <div className="app">
      <FriendList
        friends={friends}
        curSelected={curSelected}
        setCurSelected={setCurSelected}
      />
      <AddFriend show={show} setFriends={setFriends} setShow={setShow} />
      <Button onClick={handleAddFriend}>{show ? "Close" : "Add friend"}</Button>
    </div>
  );
}

export default App;

function FriendList({ friends, curSelected, setCurSelected }) {
  return (
    <div className="friend-list">
      {friends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.name}
          curSelected={curSelected}
          setCurSelected={setCurSelected}
        />
      ))}
    </div>
  );
}

function Friend({ friend, setCurSelected }) {
  function handleCurSelected(friend) {
    setCurSelected(friend);
    console.log(friend);
  }
  return (
    <div className="friend">
      <div>
        <h3>{friend.name}</h3>
        <p
          className={
            friend.balance > 0 ? "green" : friend.balance < 0 ? "red" : " "
          }
        >
          {friend.balance > 0 && `${friend.name} owes you ${friend.balance}$`}
          {friend.balance < 0 &&
            `You owe ${friend.name} ${Math.abs(friend.balance)}$ `}
          {friend.balance === 0 && `You and ${friend.name} are even`}
        </p>
      </div>
      <Button onClick={() => handleCurSelected(friend)}>Select</Button>
    </div>
  );
}

function AddFriend({ show, setFriends, setShow }) {
  const [addFriend, setAddFriend] = useState("");
  const newFriend = { name: addFriend, balance: 0 };

  function handleFriendsList() {
    if (!addFriend) return;
    setFriends((friends) => [...friends, newFriend]);
    setAddFriend("");
    setShow(false);
  }

  return (
    <>
      {show && (
        <div className="add-friends">
          <div className="input">
            <label htmlFor="text">Friend name </label>
            <input
              type="text"
              id="text"
              style={{
                padding: "6px",
                borderRadius: "6px",
                border: "1px solid #000",
              }}
              placeholder="Add friend"
              value={addFriend}
              onChange={(e) => setAddFriend(e.target.value)}
            />
          </div>
          <Button onClick={handleFriendsList}>Add</Button>
        </div>
      )}
    </>
  );
}

function Button({ children, onClick }) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}
