export const initialState = Object.freeze({
    status: "idle",
    courses: [],
    error: null,
    departments: [],
    department: "",
    query: "",
    planner: [],
    grades: {},
});
export function transition(state, event) {
    switch (event.type) {

        case "LOAD_START":
            return {
                ...state,
                status: "loading",
                error: null
            };

        case "LOAD_OK": {
            const departments = state.departments.length > 0
                ? state.departments
                : [...new Set(event.courses.map(course => course.department))]
                    .sort();

            return {
                ...state,
                status: "ready",
                courses: event.courses,
                error: null,
                departments
            };
        }

        case "LOAD_FAIL":
            return {
                ...state,
                status: "error",
                error: event.message
            };

        case "SET_DEPARTMENT":
            if (state.department === event.department) {
                return state;
            }

            return {
                ...state,
                department: event.department
            };

        case "SET_QUERY":
            if (state.query === event.query) {
                return state;
            }

            return {
                ...state,
                query: event.query
            };

        case "ADD": {
            const course = event.course;

            // Don't add duplicate courses
            if (state.planner.some(c => c.id === course.id)) {
                return state;
            }

            // Don't add a full course
            if (course.full) {
                return state;
            }

            // Don't exceed 24 credits
            const totalCredits = state.planner.reduce(
                (sum, c) => sum + c.credits,
                0
            );

            if (totalCredits + course.credits > 24) {
                return state;
            }

            return {
                ...state,
                planner: [
                    ...state.planner,
                    {
                        id: course.id,
                        code: course.code,
                        title: course.title,
                        credits: course.credits
                    }
                ]
            };
        }

        case "REMOVE": {
            if (!state.planner.some(c => c.id === event.id)) {
                return state;
            }

            const grades = { ...state.grades };
            delete grades[event.id];

            return {
                ...state,
                planner: state.planner.filter(c => c.id !== event.id),
                grades
            };
        }

        case "SET_GRADE": {
            const currentGrade = state.grades[event.id];

            if (event.grade === "") {
                if (currentGrade === undefined) {
                    return state;
                }

                const grades = { ...state.grades };
                delete grades[event.id];

                return {
                    ...state,
                    grades
                };
            }

            if (currentGrade === event.grade) {
                return state;
            }

            return {
                ...state,
                grades: {
                    ...state.grades,
                    [event.id]: event.grade
                }
            };
        }

        default:
            return state;
    }
}
