
export function wait(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

export async function inOrder(tasks) {
    const results = [];

    for (const task of tasks) {
        const result = await task();
        results.push(result);
    }

    return results;
}
export function allAtOnce(tasks) {
    return Promise.all(tasks.map(task => task()));
}
