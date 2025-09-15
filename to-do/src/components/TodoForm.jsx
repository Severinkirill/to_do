import React, { useState } from 'react';
import { useDispatch } from 'react-redux';

const TodoForm = () => {
    const [todoText, setTodoText] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (todoText.trim() === '') return;

        dispatch({
            type: 'ADD_TODO',
            payload: {
                text: todoText
            }
        });

        setTodoText('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={todoText}
                onChange={(e) => setTodoText(e.target.value)}
                placeholder="Додати нове завдання..."
            />
            <button type="submit">Додати</button>
        </form>
    );
};

export default TodoForm;