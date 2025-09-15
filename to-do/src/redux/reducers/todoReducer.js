import { createStore } from 'redux';

const initialState = {
    todos: []
};

const todoReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'ADD_TODO':
            return {
                ...state,
                todos: [
                    ...state.todos,
                    {
                        id: Date.now(),
                        text: action.payload.text
                    }
                ]
            };
        default:
            return state;
    }
};

const store = createStore(todoReducer);

export default store;