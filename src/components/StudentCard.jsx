function StudentCard({ student }) {
  return (
    <div className="student-card">
      <img src={student.image} alt={student.name} />

      <h2>{student.name}</h2>
      <p>Email: {student.email}</p>
       <span className="course-badge">{student.course}</span>
      <p>Student ID: {student.id}</p>
    </div>
  );
}

export default StudentCard;
