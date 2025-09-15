import './App.css'
import TodoForm from './components/TodoForm';
import TodoList from './components/Todo';
import TodoFooter from './components/TodoFooter';

function App() {


  return (
    <div className="App">
      <h1>Список завдань</h1>
      <TodoForm />
      <TodoList />
      <TodoFooter />
    </div>
  )
}

export default App
