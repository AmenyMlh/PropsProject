import logo from "./logo.svg";
import "./App.css";
import AjoutCourse from "./AjoutCourse";
import ListeCourse from "./ListeCourse";

function App() {
  let courses = ["Lait", "oeufs", "sucre"];
  let nouvValeur;
  function ajouterCourse() {
    courses = [...courses, nouvValeur];
    console.log("nouvelle valeur : ", nouvValeur);
    console.log("courses : ", courses);
    nouvValeur = "";
    console.log("Ajout avec succès");
  }

  function supprimerCourse(index) {
    courses.splice(index, 1);
    console.log("nouvelle courses : ", courses);
    console.log("Supprimé avec succès");
  }
  return (
    <>
      <h1>Liste de courses</h1>
      <AjoutCourse
        valeurInput={nouvValeur}
        onChangement={(val) => (nouvValeur = val)}
        onAjouter={ajouterCourse}
      />
      <ListeCourse courses={courses} onSupprimer={supprimerCourse} />
    </>
  );
}

export default App;
