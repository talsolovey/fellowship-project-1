import './App.css'

function App() {

  return (
    <div>
      <h1>Todos App</h1>

      

      <form>
        <input placeholder="Add a new todo"/>
        <button type="submit">Add</button>
      </form>
    
      <div>
        <button>All</button>
        <button>Active</button>
        <button>Completed</button>
      </div>

      <p>n items to complete</p>
      
      <ul>
        <li>
          <input type="checkbox" /> Learn React
          <button>Edit</button>
          <button>Delete</button>
        </li>
      </ul>

      <button>Clear Completed</button>
    </div>
    
  );
}

export default App
