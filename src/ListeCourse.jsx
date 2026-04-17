function ListeCourse({ courses, onSupprimer }) {
  if (courses.length === 0) {
    return <p>Rien à afficher</p>;
  }
  return (
    <ul>
      {courses.map((course, index) => (
        <li key={index}>
          {course}
          <button onClick={() => onSupprimer(index)}>Supprimer</button>
        </li>
      ))}
    </ul>
  );
}
export default ListeCourse;
