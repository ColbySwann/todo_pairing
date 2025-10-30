import {TodoItem} from "./TodoItem.tsx";
import type {Todo} from "./Todo.ts";
import {useEffect, useState} from "react";
import {TodoDialog} from "./TodoDialog.tsx";
import {addTodo, archiveTodo, editTodo, getArchivedTodos, hardDelete, toggleStatus} from "./TodoClient.ts";

export const ArchivePage = () => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [currentTodo, setCurrentTodo] = useState<Todo | undefined>()
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
    const [shouldRefresh, setShouldRefresh] = useState<boolean>(false);

    useEffect(() => {
        (async () => {
            setTodos(await getArchivedTodos());
        })();
    }, [shouldRefresh])

    const handleAddTodo = async (todoToAdd: Todo) => {
        const savedTodo = await addTodo(todoToAdd);
        setTodos([...todos, savedTodo]);
    }

    const handleArchive = async (todo: Todo) => {
        await archiveTodo(todo);
        setShouldRefresh(prev => !prev);
    }

    const handleEditTodo = async (todoToUpdate: Todo) => {
        await editTodo(todoToUpdate);
        setTodos([...todos.map(todo => todo.id === todoToUpdate.id ? todoToUpdate : todo)])
    }

    const handleDelete = async (id: number) => {
        await hardDelete(id)
        setShouldRefresh(prev => !prev)
    }

    const handleEdit = (todo: Todo) => {
        setCurrentTodo(todo);
        setIsDialogOpen(true);
    }

    const handleOpen = () => {
        setIsDialogOpen(true);
    }

    const handleClose = () => {
        setCurrentTodo(undefined);
        setIsDialogOpen(false);
    }

    const handleToggleError = () => {
        console.log("Toggle failed");
    }

    const handleToggle = async (id: number) => {
        toggleStatus(id)
            .then((status) => {
                if (status === 200) {
                    setTodos(todos.map(todo => {
                        if (todo.id === id) {
                            if (todo.status === "incomplete") {
                                return {...todo, status: "complete"};
                            } else {
                                return {...todo, status: "incomplete"};
                            }
                        } else {
                            return todo;
                        }
                    }))
                } else {
                    handleToggleError()
                }
            })
            .catch(handleToggleError);
    }

    return (
        <>
            <h2 className={"text-4xl text-black mb-4"}>Archived Page</h2>
            <button onClick={handleOpen} className={"border-black bg-gray-400 p-2 text-black w-[200px] h-[40px]"}>Add Todo</button>
            <ul>
                {todos.map(todo => <TodoItem key={todo.id} todo={todo} onDelete={() => handleDelete(todo.id)} showDelete={true} handleToggle={handleToggle} handleEdit={handleEdit} handleArchive={handleArchive}/>)}
            </ul>
            {isDialogOpen && <TodoDialog handleClose={handleClose} addTodo={handleAddTodo} editTodo={handleEditTodo} todoToEdit={currentTodo}/>}
        </>
    );
};