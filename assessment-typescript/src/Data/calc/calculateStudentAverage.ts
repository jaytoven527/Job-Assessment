export type IStudent = {
    grades: string[]
}

export function calculateStudentAverage(student: IStudent) {
    const grades = student.grades;
    const sum    = grades.reduce((total, grade) => total + Number(grade), 0);
    return sum / grades.length;
}