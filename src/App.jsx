import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students] = useState([
    {
      id: "Ugr/38085/17",
      name: "Abel Bekele",
      email: "abel@example.com",
      course: "Frontend Development",
      image: "https://i.pravatar.cc/150?img=12"
    },
    {
      id: "Ugr/46028/16",
      name: "Sara Mohammed",
      email: "sara@example.com",
      course: "UI/UX Design",
      image: "https://i.pravatar.cc/150?img=47"
    },
    {
      id: "Ugr/30948/16",
      name: "Daniel Tesfaye",
      email: "daniel@example.com",
      course: "Backend Development",
      image: "https://i.pravatar.cc/150?img=13"
    },
    {
      id: "Ugr34098/17",
      name: "Hana Alemu",
      email: "hana@example.com",
      course: "Frontend Development",
      image: "https://i.pravatar.cc/150?img=44"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.course.toLowerCase().includes(searchTerm.toLowerCase())
  );
return (
  <div className="app">
    <Header />
    <main>
      <section className="welcome-section">
        <div>
          <p className="welcome-label">YOUR COMMUNITY</p>
          <h2>Discover Your People.</h2>
          <p>Connect with fellow learners and explore their journeys.</p>
        </div>

        <div className="student-count">
          <span>👥</span>
          <div>
            <strong>{students.length}</strong>
            <small>Students enrolled</small>
          </div>
        </div>
      </section>
   
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <StudentList students={filteredStudents} />
      <footer className="app-footer">
      <p>Built 💜 by Tati Debisa </p>
      <span> Donno what I'm doing but it compiles.</span>
    </footer>
      </main>
    </div>
  );
}

export default App;
      