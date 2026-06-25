const findDuplicates = (arr) => {
  return arr.filter((item, index) => arr.indexOf(item) !== index);
};

findDuplicates([1,2,1,3,4,2]);

// document.getElementById("myButton").addEventListener("click", function() {
//   alert("Button clicked!");
// });

/*
let  name = "sakthi"
let DOB = "16.10.2007"
const AaddaarID =1823456787654
const VID = 9876543222
let address = "10th block, mogapparir, chennai"
let image = 101098008
let phone = 9876543210


console.log(name)
console.log(DOB)
console.log(AaddaarID)
console.log(VID)
console.log(address)
console.log(image)
console,log(phone)
*/
 function andList(arr){
  result = "";
  n = arr.lenght
  for(i = 0; i < n; i++){
    if(i == n-1){
      result += " and ".join(arr[i])
    }
    else{
     result += ",".join(arr[i])
    }
  }
  return result
 }



const My_details = {
  "Name": "Sakthivelan",
  "course": "Bachelor of Computer Applications (BCA)",
  "college":"Loyola College, Chennai ",
  "Subjects":["Web Programming", "Relational database Management", "Python", "Java"],
  "cgpa":8.97,
  "project": "'Tailor Junction'",
}

console.log(andList(My_details.Subjects))


const intro = 
`My name is ${My_details.Name}. I completed my ${My_details.course}  at ${My_details.college} with a foundation in ${My_details.course} where I maintain a CGPA of ${My_details.cgpa}.With hands-on internship experience in full-stack web and mobile app development, my focus is on writing clean, maintainable code following the DRY principle, and I am eager to contribute as a Software Full Stack Developer.
`
``










