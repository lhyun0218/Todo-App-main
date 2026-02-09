import { useState } from "react";
import "./App.css";

function App() {
  const [todoList, setTodoList] = useState([
    { id: 0, content: "123" },
    { id: 1, content: "코딩 공부하기" },
    { id: 2, content: "잠 자기" },
  ]);

  return (
    <>
      <header id="AppName">
      <h1>Todo앱</h1>
      </header>
      <TodoList todoList={todoList} setTodoList={setTodoList} />
      <hr />
      <TodoInput todoList={todoList} setTodoList={setTodoList} />
    </>
  );
}

function TodoInput({ todoList, setTodoList }) {
  const [inputValue, setInputValue] = useState("");

  return (
    <div id="add">
      <input
        placeholder=" 10글자 이내"
        maxLength={10}
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
      />
      <button className="button" 
        onClick={() => {
                    if (!inputValue) {
            return alert("내용을 입력해주세요!")
          }
          const newTodo = { id: Number(new Date()), content: inputValue };
          const newTodoList = [...todoList, newTodo];
          setTodoList(newTodoList);
          setInputValue("");
        }}
      >
        추가하기
      </button>
    </div>
  );
}

function TodoList({ todoList, setTodoList }) {
  return (
    <ul>
      {todoList.map((todo) => (
        <Todo key={todo.id} todo={todo} setTodoList={setTodoList} />
      ))}
    </ul>
  );
}

function Todo({ todo, setTodoList }) {
  
  const [inputValue, setInputValue] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  return (
    
    <li>
      <input type="checkbox" />
 {/* 1. 조건부 렌더링: 수정 모드일 때만 인풋창을 보여줌 */}
      {isEdit ? (
        <input
          maxLength={10}
          placeholder=" 수정할 내용을 적으세요"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
        />
      ) : (
        // 수정 모드가 아닐 때는 원래 글자만 보여줌
        <span>{todo.content}</span>
      )}

      <button
        className="button"
        onClick={() => {
          // [상태 A] 이미 수정 모드인 상태에서 '완료'를 눌렀을 때
          if (isEdit) {
            if (!inputValue) {
              return alert("수정할 내용을 입력해주세요!");
            }
            // 2. 부모의 todoList 데이터를 실제로 수정하는 로직
            setTodoList((prev) =>
              prev.map((el) =>
                el.id === todo.id ? { ...el, content: inputValue } : el
              )
            );
            setIsEdit(false); // 3. 수정 끝났으니 스위치를 끔 (다시 글자로 변신!)
            setInputValue(""); // 인풋창 비워주기
          } 
          // [상황 B] 일반 모드에서 '수정' 버튼을 눌렀을 때
          else {
            setIsEdit(true); // 4. 스위치를 켬 (인풋창으로 변신!)
            setInputValue(todo.content); // 수정하기 편하게 기존 글자를 미리 넣어줌
          }
        }}
      >
        {/* 스위치 상태에 따라 버튼 글자도 바꿔주는 센스! */}
        {isEdit ? "완료" : "수정"}
      </button>      <button className="button"
        onClick={() => {
          setTodoList((prev) => {
            return prev.filter((el) => el.id !== todo.id);
          });
        }}
      >
        삭제
      </button>
    </li>
  );
}

export default App;
