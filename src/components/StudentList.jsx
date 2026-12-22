 import StudentCard from "./StudentCard";

function StudentList({ students }) {
  if (students.length === 0) {
    return (
      <div className="no-results">
        <span>🔎</span>
        <h3>No students found</h3>
        <p>Try searching with a different name or course.</p>
      </div>
    );
  }

  return (
    <div className="student-list">
      {students.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  );
}

export default StudentList;

 