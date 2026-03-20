function calculateAverage(grades: number[]): number {
  const sum = grades.reduce((acc, grade) => acc + grade, 0);
  return sum / grades.length;
}

const GradeCalculator = () => {
  const grades: number[] = [85, 90, 78, 100];

  return (
    <div className="p-4">
      <h2>Calificaciones:</h2>
      <ul>
        {grades.map((grade, index) => (
          <li key={index}>{grade}</li>
        ))}
      </ul>

      <h3 className="mt-4">
        Promedio: {calculateAverage(grades)}
      </h3>
    </div>
  );
};

export default GradeCalculator;