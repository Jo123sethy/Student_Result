import React from 'react';
import Student from './Student';
import image1 from "../assets/97.jpg"
import image2 from "../assets/69.jpg"
import image3 from "../assets/102.jpg"
import image4 from "../assets/113.jpg"
import image5 from "../assets/169.jpg"
import image6 from "../assets/435.jpg"
import image7 from "../assets/453.jpg"
import image8 from "../assets/564.jpg"
import image9 from "../assets/785.jpg"
import image10 from "../assets/826.jpg"

const students = [
  { id: 1, name: 'jyoti', rollNo: '101',  percentage: 92, image:image1},                    
  { id: 2, name: 'jo', rollNo: '102', percentage: 75, image:image2},
  { id: 3, name: 'deepti', rollNo: '103', percentage:53, image:image3 },              
  { id: 4, name: 'lipi', rollNo: '104', percentage:40, image:image4},
  { id: 5, name: 'shruti', rollNo: '105', percentage:55, image:image5},         
  { id: 6, name: 'babu', rollNo: '106', percentage:80, image:image6 },
  { id: 7, name: 'barsa', rollNo: '107', percentage: 65, image:image7},                  
  { id: 8, name: 'Sony', rollNo: '108', percentage: 25, image:image8},
  { id: 9, name: 'Olive', rollNo: '109', percentage: 45, image:image9},
  { id: 10, name: 'seema', rollNo: '110', percentage: 98, image:image10 },
];

function Students() {
  return (
    <div className="students">
      {students.map((mark, index) => (
        <Student key={mark.id} student={mark} />
      ))}
    </div>
  );
}

export default Students;