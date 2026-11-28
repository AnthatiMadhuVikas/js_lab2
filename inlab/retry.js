// IN-LAB TASK (AI closed). Do this in the lab, not at home.
//
// retry(task, attempts, delayMs)
//   task      a function returning a promise (e.g. () => fetchCourses({}))
//   attempts  how many times to try in total (at least 1)
//   delayMs   how long to wait between attempts
// Resolve with the first successful result. If every attempt fails, reject
// with the LAST error. Don't wait after the final failure.
// Stretch: double the delay after each failure (exponential backoff), when
// called as retry(task, attempts, delayMs, { backoff: true }).
import { wait } from "../src/s03-async.js";

export async function retry(task, attempts, delayMs, { backoff = false } = {}) {
   let lastError;

    for (let i = 0; i < attempts; i++) {
        try {
            const result = await task();
            return result;
        }
        catch (error) {
            lastError = error;

            // Don't wait after the final failure
            if (i === attempts - 1) {
                throw lastError;
            }

            // Wait before the next attempt
            await wait(delayMs);

            // Double delay if backoff is enabled
            if (backoff) {
                delayMs *= 2;
            }
        }
    }
}
