
export function buildCoursesUrl({ department = "", q = "" } = {}) {
    const params = new URLSearchParams();

    if (department.trim() !== "") {
        params.set("department", department);
    }

    if (q.trim() !== "") {
        params.set("q", q);
    }

    const queryString = params.toString();

    return queryString
        ? `/api/courses?${queryString}`
        : "/api/courses";
}

export async function getJSON(url, fetchFn = fetch) {
    const response = await fetchFn(url);

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
}

export function fetchCourses(filters, fetchFn = fetch) {
    const url = buildCoursesUrl(filters);
    return getJSON(url, fetchFn);
}
