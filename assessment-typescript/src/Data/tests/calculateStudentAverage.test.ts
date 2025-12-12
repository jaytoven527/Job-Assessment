import { calculateStudentAverage } from "../calc/calculateStudentAverage";

function assert(expected, actual) {
    if (expected !== actual) throw new Error(`Expected ${expected}. Received ${actual}`)
}

const testData = [
    {
        student:     { grades: ['1', '2', '3'] },
        expectation: 2,                                // expectation
    }
];


// Run tests
testData.forEach(({ student: data, expectation }) => {
    assert(calculateStudentAverage(data), expectation)
});