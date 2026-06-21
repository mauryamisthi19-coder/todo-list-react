import './App.css';
import Header from "./MyComponents/Header";
import Footer from "./MyComponents/Footer";
import { Todos } from "./MyComponents/Todos";
import AddTodo from "./MyComponents/AddTodo";

import React, { useState } from 'react';

function App() {

  const [todos, setTodos] = useState([
    {
      sno: 1,
      title: "Go to the market",
      desc: "You must go to the market"
    },
    {
      sno: 2,
      title: "Go to the mall",
      desc: "You must go to the mall"
    },
    {
      sno: 3,
      title: "Go to the movie",
      desc: "You must go to the movie"
    }
  ]);

  const onDelete = (todo) => {
    setTodos(todos.filter((e) => e !== todo));
  };

  const addTodo = (title, desc) => {
    let sno;

    if (todos.length === 0) {
      sno = 1;
    } else {
      sno = todos[todos.length - 1].sno + 1;
    }

    const myTodo = {
      sno: sno,
      title: title,
      desc: desc
    };

    setTodos([...todos, myTodo]);
  };

  return (
    <>
      <Header title="MyTodoList" searchBar={true} />

      <AddTodo addTodo={addTodo} />

      <Todos todos={todos} onDelete={onDelete} />

      <Footer />
    </>
  );
}

export default App;