import { useState } from "react";
import "./App.css";

const initialFriends = [
  { name: "Clark", balance: -7, id: crypto.randomUUID() },
  { name: "Sarah", balance: 20, id: crypto.randomUUID() },
  { name: "Antony", balance: 0, id: crypto.randomUUID() },
];

function App() {
  const [show, setShow] = useState(false);
  const [friends, setFriends] = useState(initialFriends);
  const [curSelected, setCurSelected] = useState(null);

  function handleSplitBill(value) {
    setFriends((friends) =>
      friends.map((friend) =>
        friend.id === curSelected.id
          ? { ...friend, balance: friend.balance + value }
          : friend,
      ),
    );
  }

  function handleAddFriend() {
    setShow((show) => !show);
  }

  function handleCurSelected(friend) {
    setCurSelected((selected) => (friend.id === selected?.id ? null : friend));
    console.log(friend);
  }

  return (
    <div className="app">
      <div className="add-form">
        <FriendList
          friends={friends}
          curSelected={curSelected}
          setCurSelected={setCurSelected}
          handleCurSelected={handleCurSelected}
        />
        <AddFriend show={show} setFriends={setFriends} setShow={setShow} />
        <div>
          <Button onClick={handleAddFriend}>
            {show ? "Close" : "Add friend"}
          </Button>
        </div>
      </div>
      <SplitBill
        curSelected={curSelected}
        setCurSelected={setCurSelected}
        handleSplitBill={handleSplitBill}
      />
    </div>
  );
}

export default App;

function FriendList({
  friends,
  curSelected,
  setCurSelected,
  handleCurSelected,
}) {
  return (
    <div className="friend-list">
      {friends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.name}
          curSelected={curSelected}
          setCurSelected={setCurSelected}
          handleCurSelected={handleCurSelected}
        />
      ))}
    </div>
  );
}

function Friend({ friend, curSelected, handleCurSelected }) {
  return (
    <div
      className={
        friend.name === curSelected?.name ? "selected friend" : "friend"
      }
    >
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
      <Button onClick={() => handleCurSelected(friend)}>
        {curSelected?.id === friend.id ? "Close" : "Select"}
      </Button>
    </div>
  );
}

function AddFriend({ show, setFriends, setShow }) {
  const [addFriend, setAddFriend] = useState("");
  const newFriend = { name: addFriend, balance: 0, id: crypto.randomUUID() };

  function handleFriendsList(e) {
    e.preventDefault();
    if (!addFriend) return;
    setFriends((friends) => [...friends, newFriend]);
    setAddFriend("");
    setShow(false);
  }

  return (
    <>
      {show && (
        <form className="add-friends" onSubmit={handleFriendsList}>
          <h3>Add friend to split bill</h3>
          <div className="input">
            <label htmlFor="text">Friend Name</label>
            <input
              type="text"
              id="text"
              className="bill-value"
              placeholder="Add friend"
              value={addFriend}
              onChange={(e) => setAddFriend(e.target.value)}
            />
          </div>
          <Button>Add</Button>
        </form>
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

function SplitBill({ curSelected, setCurSelected, handleSplitBill }) {
  const [billValue, setBillValue] = useState("");
  const [expense, setExpense] = useState("");
  const [payer, setPayer] = useState("You");
  const friendExpense = billValue - expense;
  const balance = payer === curSelected?.name ? -expense : friendExpense;

  function handleSplit() {
    if (!billValue || !expense) return;

    handleSplitBill(balance);
    setBillValue("");
    setExpense("");
    setPayer("You");
    setCurSelected(null);
  }

  return (
    <>
      {curSelected && (
        <div className="split-bill">
          <h3>Split bill with {curSelected?.name}</h3>
          <div className="bill-inputs">
            <label htmlFor="bill">Bill value</label>
            <input
              type="text"
              id="bill"
              className="bill-value"
              value={billValue}
              onChange={(e) => setBillValue(Number(e.target.value))}
            />
          </div>
          <div className="bill-inputs">
            <label htmlFor="your-expense">Your expense</label>
            <input
              type="text"
              id="your-expense"
              className="bill-value"
              value={expense}
              onChange={(e) => setExpense(Number(e.target.value))}
            />
          </div>
          <div className="bill-inputs">
            <label htmlFor="friend-expense">{curSelected.name}'s expense</label>
            <input
              type="text"
              id="friend-expense"
              className="bill-value"
              value={friendExpense}
              disabled
            />
          </div>
          <div className="bill-inputs">
            <label htmlFor="pay-bill">Who is paying the bill?</label>
            <select
              name=""
              id="pay-bill"
              className="bill-value"
              value={payer}
              onChange={(e) => setPayer(e.target.value)}
            >
              <option value="You">You</option>
              <option value={curSelected.name}>{curSelected.name}</option>
            </select>
          </div>
          <Button onClick={handleSplit}>Split Bill</Button>
        </div>
      )}
    </>
  );
}
