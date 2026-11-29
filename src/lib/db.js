// export const getTodos = async () => {
//     const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/todos`);
//     const todos = res.json();
//     return todos;
// }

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