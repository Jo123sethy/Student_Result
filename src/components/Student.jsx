import React from 'react';

function Student({ student }) {
  let cardStyle = {};

  if (student.percentage >= 90) {
    cardStyle = { backgroundColor: 'green', color: 'white' };
  } else if (student.percentage >= 70 && student.percentage < 90) {
    cardStyle = { backgroundColor: 'lightgreen', color: 'black' };
  } else if (student.percentage >= 55 && student.percentage < 70) {
    cardStyle = { backgroundColor: 'yellow', color: 'black' };
  } else if (student.percentage >= 35 && student.percentage < 55) {
    cardStyle = { backgroundColor: 'hotpink', color: 'black' };
  } else {
    cardStyle = { backgroundColor: 'red', color: 'white' };
  }

  return (
    <div className="card" style={cardStyle}>
      <p>{student.id}</p>
      <img src={student.image} alt={student.name} />
      <h2>{student.name}</h2>
      <p>Roll No: {student.rollNo}</p>
      <p>Percentage: {student.percentage}%</p>
    </div>
  );
}

export default Student;