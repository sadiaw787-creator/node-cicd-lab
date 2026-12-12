
const { test } = require('node:test');
const assert = require('node:assert');
const { getStudentInfo, getGrade } = require('./app');

// Test Case 1: Student ID
test('Student ID should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };

    assert.strictEqual(getStudentInfo(student).id, 102);
});

// Test Case 2: Student Name
test('Student name should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };

    assert.strictEqual(getStudentInfo(student).name, 'Sara Khan');
});

// Test Case 3: Student Course
test('Student course should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };

    assert.strictEqual(getStudentInfo(student).course, 'Computer Science');
});

// Test Case 4: Student Semester
test('Student semester should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };

    assert.strictEqual(getStudentInfo(student).semester, 6);
});

// Test Case 5: Grade A
test('Marks 85 should return Grade A', () => {
    assert.strictEqual(getGrade(85), 'A');
});

// Test Case 6: Grade B
test('Marks 75 should return Grade B', () => {
    assert.strictEqual(getGrade(75), 'B');
});

// Test Case 7: Grade C
test('Marks 65 should return Grade C', () => {
    assert.strictEqual(getGrade(65), 'C');
});

// Test Case 8: Grade D
test('Marks 55 should return Grade D', () => {
    assert.strictEqual(getGrade(55), 'D');
});

// Test Case 9: Grade F
test('Marks 40 should return Grade F', () => {
    assert.strictEqual(getGrade(40), 'F');
});

// Test Case 10: Boundary 80
test('Marks 80 should return Grade A', () => {
    assert.strictEqual(getGrade(80), 'A');
});

// Test Case 11: Boundary 79
test('Marks 79 should return Grade B', () => {
    assert.strictEqual(getGrade(79), 'B');
});
