
import { useReducer } from 'react';

type Todo = {
  id: number;
  title: string;
};

type Action =
  | { type: 'ADD_TODO'; payload: string }
  | { type: 'REMOVE_TODO'; payload: number };

const todoReducer = (state: Todo[], action: Action): Todo[] => {
  switch (action.type) {
    case 'ADD_TODO':
      return [
        ...state,
        {
          id: Date.now(),
          title: action.payload,
        },
      ];

    case 'REMOVE_TODO':
      return state.filter(todo => todo.id !== action.payload);

    default:
      return state;
  }
};

export const useTodos = () => {
  const [todos, dispatch] = useReducer(todoReducer, []);

  const addTodo = (title: string) => {
    if (title.trim() === '') return;
    dispatch({ type: 'ADD_TODO', payload: title });
  };

  const removeTodo = (id: number) => {
    dispatch({ type: 'REMOVE_TODO', payload: id });
  };

  return {
    todos,
    addTodo,
    removeTodo,
  };
};
