
## 1. State Management

Q: Where should the todos state live? Why?<br>
A: The todos state should live in the parent component (like App.js) because it needs to be shared across multiple child components such as the todo list, the form to add todos, and stats display. This avoids duplicating state and keeps data consistent by "lifting state up," a key React pattern.
<br>
Q: How did you structure the todo data?<br>
A: Each todo is represented as an object with three properties:

- id: a unique identifier

- text: the todo text string

- completed: a boolean indicating whether the todo is done.
<br>
Q: How do you generate unique IDs?<br>
A: Unique IDs can be generated using Date.now() which returns a timestamp in milliseconds, ensuring each new todo has a distinct id. For more robust solutions, libraries like uuid can be used. This helps React use keys to efficiently update lists.

## 2. Component Communication

Q: How does TodoForm communicate with App?<br>
A: TodoForm receives a prop like onAdd which is a function passed down from App. When the form submits a new todo, it calls this function with the new todo text, allowing App to add it to state. This is called "lifting state up": the child triggers a callback to update parent state.
<br>
Q: How does TodoItem update parent state?<br>
A: Similar to TodoForm, TodoItem receives callbacks as props like onToggle and onDelete. When the user checks/unchecks or deletes a todo, these handlers call the parent functions with the todo's id to update state up in App.jsx.
<br>
Q: Why do we lift state up?
A: Lifting state up keeps shared or related data in a common ancestor so multiple components can stay in sync and reflect changes consistently. Without this, different parts of the app might have conflicting views of the data.

## 3. Conditional Rendering

Q: How do you show "No todos" when list is empty?<br>
A: In the TodoList component, check if the todos array is empty (if (todos.length === 0)) and return a message instead of rendering a list.
<br>
Q: How do you style completed todos differently?<br>
A: Completed todos get a different CSS class (e.g., className={todo.completed ? 'completed' : ''}), and the CSS applies styles like strikethrough text or gray color to indicate completion visually.

## 4. Calculations

Q: How do you calculate completed count?<br>
A: Use array .filter() to get all todos with completed: true and then .length to count them: todos.filter(todo => todo.completed).length.
<br>
Q: How do you calculate remaining count?<br>
A: Subtract the completed count from the total todos count: todos.length - completedCount. This gives the number of active/incomplete todos.

## 5. Edge Cases

Q: What happens if user submits empty input?<br>
A: Before adding, validate input with .trim() to ignore spaces; if empty, do nothing and do not add a new todo. This prevents empty todos from appearing.
<br>
Q: What if they delete all todos?<br>
A: The list becomes empty, so conditional rendering shows the "No todos yet!" message. The app should handle zero-item arrays without errors.
<br>
Q: What if they mark all as complete?<br>
A: All todos receive completed: true. The UI styles all accordingly, and the stats show all completed. The app should handle this gracefully.
