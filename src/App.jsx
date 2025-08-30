import { useState, useCallback, useEffect, useRef, useContext, createContext } from 'react';

// Create the TodoContext
const TodoContext = createContext({
  todos: [],
  addTodo: (todo) => {},
  updateTodo: (id, todo) => {},
  deleteTodo: (id) => {},
  toggleComplete: (id) => {},
});

const TodoProvider = TodoContext.Provider;

const useTodo = () => {
  return useContext(TodoContext);
};

// TodoForm Component
const TodoForm = () => {
  const [todo, setTodo] = useState("");
  const { addTodo } = useTodo();

  const add = (e) => {
    e.preventDefault();
    if (!todo) return;
    addTodo({ todo, completed: false });
    setTodo("");
  };

  return (
    <form onSubmit={add} className="flex rounded-lg overflow-hidden shadow-lg">
      <input
        type="text"
        placeholder="Write a new task..."
        className="w-full border-none outline-none py-3 px-4 text-lg bg-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-indigo-400 transition-all duration-300"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />
      <button
        type="submit"
        className="bg-indigo-600 text-white px-6 py-3 text-lg font-semibold transition-all duration-300 hover:bg-indigo-700 active:scale-95"
      >
        Add
      </button>
    </form>
  );
};

// TodoItem Component
const TodoItem = ({ todo }) => {
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);
  const { updateTodo, deleteTodo, toggleComplete } = useTodo();

  const editTodo = () => {
    updateTodo(todo.id, { ...todo, todo: todoMsg });
    setIsTodoEditable(false);
  };

  const toggleCompleted = () => {
    toggleComplete(todo.id);
  };

  return (
    <div
      className={`flex items-center justify-between rounded-xl px-5 py-4 my-2 shadow-lg transition-all duration-300 transform hover:scale-[1.02] 
      ${todo.completed ? 'bg-green-500/70' : 'bg-gray-800/70'} text-white`}
    >
      <div className="flex items-center flex-grow">
        <input
          type="checkbox"
          className="cursor-pointer h-6 w-6 text-indigo-600 bg-gray-100 border-gray-300 rounded focus:ring-indigo-500 transition-all duration-300"
          checked={todo.completed}
          onChange={toggleCompleted}
        />
        <input
          type="text"
          className={`flex-grow border-none outline-none text-xl ml-4 bg-transparent transition-all duration-300
            ${isTodoEditable ? 'border-2 border-indigo-500 rounded px-2' : 'border-transparent'}
            ${todo.completed ? 'line-through text-gray-200' : ''}`}
          value={todoMsg}
          onChange={(e) => setTodoMsg(e.target.value)}
          readOnly={!isTodoEditable}
        />
      </div>
      <div className="flex-shrink-0 flex gap-2 ml-4">
        <button
          className="bg-gray-100/30 text-white rounded-lg p-2 transition-all duration-300 hover:bg-white hover:text-indigo-600 shadow-md"
          onClick={() => {
            if (todo.completed) return;
            if (isTodoEditable) {
              editTodo();
            } else {
              setIsTodoEditable((prev) => !prev);
            }
          }}
          disabled={todo.completed}
        >
          {isTodoEditable ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14.25v2.25M18 18v2.25M18 20.25h2.25M18 18h2.25M18 18h-2.25" />
            </svg>
          )}
        </button>
        <button
          className="bg-gray-100/30 text-white rounded-lg p-2 transition-all duration-300 hover:bg-white hover:text-red-500 shadow-md"
          onClick={() => deleteTodo(todo.id)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9.53a4 4 0 01-5.494 0L1 14.5m13.74 4.542l.525-.794a4 4 0 01-.01-5.18l-5.494-7.468a4 4 0 01-5.494 0L1 14.5" />
          </svg>
        </button>
      </div>
    </div>
  );
};

// Main App component
function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]);
  };

  const updateTodo = (id, todo) => {
    setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo)));
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id ? { ...prevTodo, completed: !prevTodo.completed } : prevTodo
      )
    );
  };

  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos"));
    if (storedTodos && storedTodos.length > 0) {
      setTodos(storedTodos);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}>
      <style>
        {`
          @keyframes gradient-animation {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animated-gradient-bg {
            background: linear-gradient(-45deg, #FF6B6B, #FFD166, #06D6A0, #118AB2, #073B4C);
            background-size: 400% 400%;
            animation: gradient-animation 15s ease infinite;
          }
        `}
      </style>
      <div className='w-full h-screen flex flex-wrap justify-center items-center animated-gradient-bg p-4 font-sans relative overflow-hidden'>
        <div className="w-full max-w-2xl mx-auto shadow-2xl rounded-3xl p-6 bg-white/20 backdrop-blur-md relative z-10 transition-all duration-300 hover:shadow-gray-500">
          <h1 className="text-4xl font-extrabold text-center mb-6 text-white drop-shadow-lg">
            <span role="img" aria-label="checklist">📋</span> Your Tasks
          </h1>
          <div className="mb-4">
            <TodoForm />
          </div>
          <div className="flex flex-col gap-y-3">
            {todos.map((todo) => (
              <div key={todo.id}>
                <TodoItem todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
