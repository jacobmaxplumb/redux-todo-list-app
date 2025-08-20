import { useDispatch, useSelector } from "react-redux";
import { clearText, setText } from "../state/todoFormSlice";
import { useAddTodoMutation } from "../state/todoListApi";

export const TodoForm = () => {
    const text = useSelector(state => state.todoForm.text);
    const [addTodo] = useAddTodoMutation();
    const dispatch = useDispatch();

    const handleAdd = () => {
        addTodo({text: text, completed: false});
        dispatch(clearText())
    }

    return <div>
        <input value={text} onChange={e => dispatch(setText(e.target.value))}/>
        <button onClick={handleAdd}>Add</button>
    </div>;
}