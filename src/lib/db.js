export const getUserTodos = async (userId) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/todos/${userId}`);
    const todos = await res.json();
    return todos;
}

export const getTodoById = async (userId, taskId) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/todos/${userId}/${taskId}`, {cache: "no-store"});
    const todo = await res.json();
    return todo;
}

export const addTodo = async (todo) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/todos`, {
        method: "POST",
        headers: {
            "Content-type" : "application/json"
        },
        body: JSON.stringify(todo)
    });
    if(!response.ok){
        throw new Error(`Request failed ${response.status}`)
    }
    return response.json();
}

export const updateTodo = async (userId, taskId, updatedTask) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/todos/${userId}/${taskId}`, {
        method: "PATCH",
        headers: {
            "Content-type" : "application/json"
        },
        body: JSON.stringify(updatedTask)
    });
    if(!response.ok){
        throw new Error(`Request failed ${response.status}`)
    }
    return response.json();
}
