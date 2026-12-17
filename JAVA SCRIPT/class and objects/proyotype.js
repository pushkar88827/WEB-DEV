//object example 
// const student ={
//     Name: "pushkar",
//     marks: 90,
//     printmarks: function(){
//         console.log(this.marks);
//     },
// };

 const employee ={
    calcTax: function(){
        console.log("tax rate is 10%");
    },
 };

 const karanarjun ={
    salary: 50000, 
 };

 const ram ={
    salary: 60000,
    calcTax(){
        console.log("Tax rate is 20%");
    },
 }


 karanarjun.__proto__ = employee;
 ram.__proto__ = employee;