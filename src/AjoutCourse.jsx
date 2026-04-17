function AjoutCourse({ onAjouter, onChangement, valeurInput }) {
  return (
    <>
      <input
        type="text"
        value={valeurInput}
        onChange={(e) => onChangement(e.target.value)}
        placeholder="Nom du produit"
      />
      <button onClick={onAjouter}> Ajouter</button>
    </>
  );
}
export default AjoutCourse;
