export const getUserTodos = async (userId) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/todos/${userId}`);
    const todos = await res.json();
    return todos;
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