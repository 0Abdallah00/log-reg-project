
import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './signup.css';

export default function Search() {
  const [query, setQuery] = useState('');
  const [students, setStudents] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      setStudents([]);
      setError('Please enter a name or email');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await axios.get(
        `http://localhost:3001/search`,
        { params: { q: query } }
      );

      setStudents(result.data.results);
    } catch (err) {
      setError('Search failed. Please try again.');
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="form-container">
        <h1>Search Students</h1>

        <form onSubmit={handleSearch}>
          <input
            className="input-box"
            type="text"
            placeholder="Enter student name or email"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <button className="button" type="submit">
            Search
          </button>
        </form>

        {loading && <p>Loading...</p>}
        {error && <p className="form-error">{error}</p>}

        {students.map((student) => (
          <div key={student._id} className="student-result">
            <h3>{student.Name}</h3>
            <p>Email: {student.Email}</p>
            <p>Age: {student.Age}</p>
          </div>
        ))}

        {!loading && query && students.length === 0 && !error && (
          <p>No students found</p>
        )}

        <Link to="/profile">Back to Profile</Link>
      </section>
    </main>
  );
}
