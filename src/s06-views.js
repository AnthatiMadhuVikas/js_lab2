
// Section 06 — From state to screen: views

// What one course card shows.
export function cardView(course, planner) {
    const inPlanner = planner.some(c => c.id === course.id);

    const seatsLeft =
        course.seatsLeft ??
        course.availableSeats ??
        course.remainingSeats ??
        course.seats ??
        (Number.isFinite(course.capacity) && Number.isFinite(course.enrolled)
            ? course.capacity - course.enrolled
            : undefined);

    const isFull = course.full === true || seatsLeft === 0;

    let seats;

    if (isFull) {
        seats = "Full";
    } else if (Number.isFinite(seatsLeft)) {
        seats = `${seatsLeft} seat${seatsLeft === 1 ? "" : "s"} left`;
    } else {
        seats = "";
    }

    return {
        id: course.id,
        heading: `${course.code} · ${course.title}`,
        meta: `${course.credits} credits · ${course.department}`,
        seats,
        inPlanner,
        buttonLabel: inPlanner ? "Remove" : "Add",
        disabled: isFull && !inPlanner
    };
}


// Planner summary.
export function summaryView(planner) {
    const count = planner.length;

    const credits = planner.reduce(
        (sum, course) => sum + course.credits,
        0
    );

    let text;

    if (count === 0) {
        text = "Nothing planned yet";
    } else {
        text = `${count} ${count === 1 ? "course" : "courses"} · ${credits} credits`;
    }

    return {
        count,
        credits,
        overLimit: credits > 24,
        text
    };
}


// Status line above the list.
export function statusView(state) {
    switch (state.status) {
        case "loading":
            return {
                message: "Loading courses…",
                showRetry: false
            };

        case "error":
            return {
                message: `Couldn't load courses: ${state.error}`,
                showRetry: true
            };

        case "ready":
            if (state.courses.length === 0) {
                return {
                    message: "No courses match.",
                    showRetry: false
                };
            }

            return {
                message: "",
                showRetry: false
            };

        default:
            return {
                message: "",
                showRetry: false
            };
    }
}


// Grade points on a 10-point scale.
export const GRADE_POINTS = Object.freeze({
    A: 10,
    "A-": 9,
    B: 8,
    "B-": 7,
    C: 6,
    D: 5,
    F: 0
});


// SGPA calculator.
export function sgpaView(planner, grades) {
    const total = planner.length;

    let graded = 0;
    let credits = 0;
    let weightedPoints = 0;

    for (const course of planner) {
        const grade = grades[course.id];

        if (
            grade !== undefined &&
            grade !== "" &&
            Object.hasOwn(GRADE_POINTS, grade)
        ) {
            graded++;

            credits += course.credits;

            weightedPoints +=
                course.credits * GRADE_POINTS[grade];
        }
    }

    let sgpa = null;

    if (credits > 0) {
        sgpa = Math.round(
            (weightedPoints / credits) * 100
        ) / 100;
    }

    let text;

    if (total === 0) {
        text = "Add courses to the planner first";
    } else if (graded === 0) {
        text = "Pick a grade to see your SGPA";
    } else if (graded === total) {
        text = `SGPA ${sgpa.toFixed(2)}`;
    } else {
        text = `SGPA ${sgpa.toFixed(2)} · ${graded} of ${total} courses graded`;
    }

    return {
        graded,
        total,
        credits,
        sgpa,
        text
    };
}
