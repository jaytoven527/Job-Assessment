import React, { useEffect, useState, useMemo } from "react";



const Student = ({student}) => {
    const {id, pic, lastName, firstName, email, company, skill, grades} = student;


    const mostInteristingInfo = 'email';

    const average = useMemo(() => {return 12}, [grades]);
    return (
        <article key={id} className={"student dev " + `prioritize-${mostInteristingInfo}`} style={{'--color':'green'}}>
            <div className="student-info">
                <figure>
                    <img src={pic} alt={lastName} />
                </figure>
                <header className="name">
                    <p><span className="student-name">{firstName} {lastName}</span></p>
                </header>
                <ul className="details">
                    <li>Email: {email}</li>
                    <li>Company: {company}</li>
                    <li>Skill: {skill}</li>
                    <li>Average: {average}</li>
                </ul>
            </div>
        </article>
    )
}


export default function StudentList () {

    const [data, setData] = useState(null);

   const getData = () => {
       fetch('https://api.hatchways.io/assessment/students')
       .then((response) => response.json())
       .then((json) => {
           console.log(json);
           setData(json);
       });

   } 

useEffect(() => {
   getData();
}, []);

if (!data) {
    return 'No data has been provided.';
}



const {students} = data;
    return (
        <ul className="students">
           {students.map( (student) => <li key={student.id} ><Student student={student} /></li>)} 
        </ul>
    );
}