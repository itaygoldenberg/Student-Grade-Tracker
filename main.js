const firstName = document.getElementById("studentFirstName");
const lastName = document.getElementById("studentLastName");
const studentGrade = document.getElementById("grade");
const btn =  document.getElementById("studentInfoBtn")


const summing = document.getElementById("sum")

let sumGrades = 0;
let sumStudents = 0;

let students= [];




function addStudent(){

    console.log("run")
    const firstNameValue = firstName.value;
    const lastNameValue = lastName.value;
    const gradeValue = Number (studentGrade.value);
    


    

if (firstNameValue === "") {
    alert("Enter first name");
    return;
}

if (lastNameValue === "") {
    alert("Enter last name");
    return;
}

if (studentGrade.value === "") {
    alert("Enter  grade");
    return;
}

if (gradeValue < 0 || gradeValue > 100) {
    alert("Invalid grade try again");
    return;
}


if (firstNameValue.length < 2) {
    alert("First name too short!");
    return;
}


if (lastNameValue.length < 2) {
    alert("Last name too short!");
    return;
}



const newRow = document.createElement("tr");

newRow.innerHTML = "<td>" + firstNameValue +"</td>" +
                   "<td>"+ lastNameValue+"</td>" +
                   "<td>" + gradeValue + "</td>"

const table = document.getElementById("studentTable")

table.appendChild(newRow);

students.push({
    firstName: firstNameValue,
    lastName: lastNameValue,
    grade: gradeValue
});

console.log("saving:", students);
localStorage.setItem("savedStudents", JSON.stringify(students));



 sumGrades= sumGrades + gradeValue

sumStudents = sumStudents + 1 ;

const average = sumGrades / sumStudents

summing.innerHTML = "The average is: " + average;


}



function loadStudents() {

    const savedText = localStorage.getItem("savedStudents");

    if (savedText !== null) {
        

        
        students = JSON.parse(savedText);
        
     
        console.log("Loaded students:", students);
        
     
const table = document.getElementById("studentTable");

for (const student of students) {

     sumGrades = sumGrades + student.grade;  
    sumStudents = sumStudents + 1; 

    const newRow = document.createElement("tr");
    newRow.innerHTML = "<td>" + student.firstName +"</td>" +
                   "<td>"+ student.lastName +"</td>" +
                   "<td>" + student.grade + "</td>"

   table.appendChild(newRow);

    }
const average = sumGrades / sumStudents;
console.log("average:", average);
summing.innerHTML = "The average is: " + average
}

}

loadStudents();