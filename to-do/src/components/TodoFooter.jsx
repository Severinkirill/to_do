import React from 'react';
import { useSelector } from 'react-redux';

const TodoFooter = () => {
    const todoCount = useSelector(state => state.todos.length);

    return (
        <footer>
            <p>Загальна кількість завдань: {todoCount}</p>
        </footer>
    );
};

export default TodoFooter;