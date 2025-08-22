// find the greather length

// const findLongNumber=(str)=>{
// if(str.trim().length===0){
//     return false
// }
//  return str.split(" ")
// .reduce((accum,curElem)=>(
// curElem.length > accum.length ? curElem :accum
// )
// ,"")
// }


// console.log(findLongNumber("this is my First technical question"));

// add hash tag of front

// const hashTag=(str)=>{
//     if(str.length > 280 || str.trim().length===0){
//         return false
//     }
//    str=str.split(" ")
//    str=str.map((curElem)=>
//     curElem.charAt(0).toUpperCase()+curElem.slice(1)
    
// )
// str=`#${str.join("")}` 
// return str  
// }


// console.log(hashTag("my name is ravi"));

// how i in string many times 

// const sTring=(str,char)=>{
//     str=str.toLowerCase()
//     char=char.toLowerCase()

//   woRd=str.split("").reduce((accum,curElem)=>{
//     if(curElem===char){

//         accum++
//     }
//     return accum
// },0)

// return woRd
// }

// console.log(sTring("missIonioni","I"));

// triangle are equal
// const triangleType=(a,b,c)=>{

//     if(a==b && b==c ){

//         return "equilateral"
//     }
//     if(a==b || b==c ||c==a){
//         return "isosceles"
//     }else{
//         return "scalene"
//     }


// }

// console.log(triangleType(3,3,3));
// console.log(triangleType(3,4,3));
// console.log(triangleType(3,4,5));

// asending order

// const sortAsending=(num)=>{

//  return num.sort((a,b)=>a-b)

// }

// console.log(sortAsending([5,3,10,8]));

// palindrone
// const paliDrome=(str)=>{
// strArr=str.split("").reverse().join("")
// return str==strArr? true:false


// }

// console.log(paliDrome("ravi"));
// console.log(paliDrome("level"));

// find the max

// const findMax=(number)=>{
// return Math.max(...number)


// }

// console.log(findMax([1,2,3,6,7]));
// console.log(findMax([-1,-2,-3,-6,-7]));
// console.log(findMax([5]))
// ;

// factorial

// const factorial=(str)=>{
//   let fact=1;
//   for(let i=1;i<=str;i++){
//     fact= fact*i
  

//   }
    
//    return fact 
    
// }

// console.log(factorial(5));
// console.log(factorial(0));
// console.log(factorial(3));


// average

// const average=(str)=>{

// let word=str.reduce((accum,curElem)=> accum+curElem ,0)
// return word/str.length

// }

// console.log(average([5,10,6,2]));

// two array are equal or not

// const arrayEqual=(arr1,arr2)
//         return false
//     }

// return arr1.every((curElem,index)=> curElem===arr2[index])
// }

// console.log(arrayEqual([1,2,3],[1,2,3]));
// console.log(arrayEqual([1,2,3],[1,4,3]));
// console.log(arrayEqual([],[]));



// sum of these number

// const sumof=(str)=>{

//    let  word=Array.from(String(str),Number)
//   return word.reduce((accum,curElem)=> accum=accum+curElem,0)
// }
// console.log(sumof(12345));
// console.log(sumof(12345));
// console.log(sumof(12345));


// remove duplicate values

// const removeDuplicate=(str)=>{
// let arr=[...new Set(str)]
// return arr


// }
// console.log(removeDuplicate([1,2,3,4,5,2,3,2]));
// console.log(removeDuplicate([1,2,3,4,4,4,5,2,3,2]));

// vowel

// const vowel=(str)=>{
// let variable=["a","e","i","o","u"]
// str.split("")
// let count=0
// for( let char of str){
//     if(variable.includes(char.toLowerCase())){

//          count++
//     }

// }
// return count


// }

// console.log(vowel("helIlo World"));

// power of two
// const isPower=(number)=>{
// let a=false
// for(let i=1;i<=number;i++){
//     if(2**i==number){
//     a =true
//     }

    
    
// }
// return a
// }


// console.log(isPower(8));

// number square
// const numberSquare=(number)=>{
//  return number.reduce((accum,curElem)=> accum= accum+(curElem*curElem) ,0)

// }

// console.log(numberSquare([1,2,3]));

// find minimum

// const miniMun=(minimum)=>{
//  minimum=minimum.sort((a,b)=>{
//     if(a<b){
//         return -1
//     }
//  } )
//  return minimum

// return Math.min(...minimum)
    
// }


// camel case
// console.log(miniMun([1,3,2,5,8,9]));
// console.log(miniMun([-1,3,-2,5,-8,9]));

// const camelcase=(str)=>{
// str=str.trim().split(" ")

// str=str.map((curElem,index)=>{
//    if(index===0){
//     return curElem
//    }else{
//     return curElem.charAt(0).toUpperCase()+curElem.slice(1).toLowerCase()
   
//    }
   
   
// })

// str=str.join("")   
// return str

    


    
// }

// console.log(camelcase("hello world thApa"));

// const charcode=(char)=>{
// if(char.charCodeAt()>=97 && char.charCodeAt()<=122){
//     return true
// }else{
//     return false
// }

// }

// console.log(charcode("z"));

// const check=(str1,str2)=>{
// str1=str1.toLowerCase()
//  return str1=str1.startsWith(str2)

// }

// compare
// console.log(check("Hello world","hello"));

// const reverse=(str)=>{
//     let a=" ";
// for(let i=str.length-1;i>=0;i--){
//     // console.log(str[i]);
//     a=a+str[i]
    
// }
// return a
// }

// console.log(reverse("hello"));

// average
// const mean=(str)=>{
    
    
//  let sum=str.reduce((accum,curElem)=>accum+curElem ,0)
//  return sum/str.length
// }
// console.log(mean([1,2,3,4,5]));


// factporial
//  const factorial=(str)=>{
//     if(str===0){
//         return 1
//     }else{
//         return str*str-1
//     }

//  }
    

// console.log(factorial(5));

// fabbnacci series

// const fabnacci=(num)=>{
// if(num<=1){
//     return 1
// }else{
//     return fabnacci(num-1)+fabnacci(num-2)
// }
// }
// console.log(fabnacci(5));

// let a=0,b=1
// console.log(a);
// console.log(b);
// for(let i=0;i<=10;i++){
//     let temp=a+b
//     console.log(temp);
//     a=b
//     b=temp
    
    
// }
// const repeat=(str1,str2)=>{
   
//     let result=""
//  for(let i=0;i<str2;i++){
//  result=result+str1
    
    
// }
// return result

// }

// console.log(repeat("abc",5));

// const repeat =(num1,num2)=>{
// return num1.repeat(num2)

// }
// console.log(repeat("abc",5));

// find the length acc to given no

// const findData=(str,number)=>{
// return number<=0 ? str : str.slice(0,number)

// }

// console.log(findData("ravi_thakur is the behaviour is normal",8));

// find start letter and end letter
// const startNumber=(num1,num2)=>{
//   let a=[] ; 
//  for(let i=num1;i<=num2;i++){
//      a.push(i)
    
//  }
//   return a  
// }

// console.log(startNumber(0,5));

//  hdghsdghg *************************************

// const greaterBar=(str)=>{
    
//    return str.map((curElem,index)=>{
//   return   `${index+1}: ${"*".repeat(curElem)}`

//     })
//     .join("\n")
// }

// console.log(greaterBar([5,3,9,2]));

// *** call back function ********

// const abc=(fn)=>{
// fn()
// }
// const fn=()=>{
// console.log("i am call back");

// }
//  abc(fn)

// ******duplicate valjue******

// const myval=(number)=>{
//  return number=new Set(number)

// }
// let arr=[1,2,3,4,5,2,4]
// console.log(myval(arr));


// const myVal=(number)=>{
// return number.filter((curElem,index,arr)=>{
//     return arr.indexOf(curElem)!==index
// })

// }
// console.log(myVal([1,2,3,4,5,2,4]));

// const myVal=(str)=>{
//     let result=[]
// for( let i=0;i<str.length;i++){

//     for( let j=i+1;j<str.length;j++){
        
//         if(str[i]===str[j]){
//       result.push(str[i])
//         }
//     }
// }
// return result
// }

// console.log(myVal([1,2,3,4,5,2,4]));

// ********substring*****


// const myValue=()=>{
// str1="my name is ravi"
// str2="ravi"

// if(str1.includes(str2)){
//     console.log("present");
    
// }else{
//     console.log("not present");
    
// }


//  }
// myValue()

// const myValue=(str1,str2)=>{
// if(str1.includes(str2)){
//     return "present"
// }else{
//     return "not present"
// }
// }


// console.log(myValue("my name is ravi","ravi"));

// const str1="ravi"
// const str2="mukul"
// const str3=str1 && str2
// console.log(str3);

// let a=100
// let b=a++ + ++a
// console.log(b);

// const myvalue=(str1,str2)=>{
// let str3=str1+str2
// str3.trim()
// console.log(str3);

// }

// console.log(myvalue("ravi","jashan"));

// ***************alternative value using sgtring*************
// const myValue=(s1,s2)=>{
// let result=""
// let maxLength=Math.max(s1.length,s2.length)

// for(let i=0;i<maxLength;i++){
//    if(i<s1.length){
//     result=result+s1[i]
//    }
//    if(i<s2.length){
//     result=result+s2[i]
//    }
    
// }
// return result

// }

// let s1="ravi"
// let s2="mukul"
// console.log(myValue(s1,s2));

// const myValue=(val1,val2)=>{
// let result=""
// let maxlength=Math.max(val1.length,val2.length)

// for(let i=0;i<maxlength;i++){
//    if(i<val1.length){
//       result=result+val1[i]
//    }
//    if(i<val2.length){
//       result=result+val2[i]
//    }
// }
// return result
   
// }

// let val1="manish"
// let val2="sarik"
// console.log(myValue(val1,val2));
// *********************************************find the greather length of string

// const myValue=(str)=>{
//    str=str.split(" ")

   
//    return str.reduce((curElem,accum)=>

//         curElem.length > accum.length ? curElem:accum
        
//    ,"")
   

// }
// console.log(myValue("ravi shivansh manish sarik sachin " ));
// output:shivansh


// console.log(5-'5');
// out put:0

// ***************remove the sub array
// const arr=(str)=>{
//    let a=[]
// for(let i=0;i<str.length;i++){
//    for(let j=0;j<str[i].length;j++){
   
      
//     a.push(str[i][j])
//    }
   
// }
// return a
// }
// let variable=[[1,2],[3,4],[5,6],[7,8]]
// console.log(arr(variable));
// output:[1,2,3,4,5,6,7,8]

// ****************currying

// function add(a){
// return function(b){
//    return function(c){

//       return a+b+c
//    }
// }
// }
// let val1=add(3)(4)(6)
// console.log(val1);

// *************infinite currying

// function myValue(a){
//  return function (b){
//    if(b) return myValue(a+b)
   
//    return a
      
//    }
// }

// console.log(myValue(2)(4)(6)());

// const myVal=(a)=>{
// return (b)=>{
// if(b) return myVal(a+b)
//    return a
// }
// }

// let value=myVal(1)(2)(4)(8)()
// console.log(value);

// **************************find duplicate
// const myvalue=(str)=>{
// let result=[]
// str.filter((curElem,index,arr)=>{
//    if(arr.indexOf(curElem)!==index){
//        result.push(curElem)
//    }
// })
// return result
// }
// console.log(myvalue([1,2,3,4,2,4]));

// output:[2,4]

// **********************************destructuring

// let obj={
//     name:"ravi",
//     age:22,
//     occupation:"developer"

// }
// let {name,age}=obj
// console.log(name,age);
// output:ravi 22

// ***********template literal
// let a=7
// console.log(`this is my favourite no. is ${a}`);
// output:this is my favourite no is 7

// *********************pure or impure fn

// const myFunction=()=>{
//   let a=2
//   let b=5
//   console.log(a+b);
    
// }
// myFunction()

// pure fn
// const myFunction=(a,b)=>{   
//     return a+b
// }

// console.log(myFunction(2,7));
// console.log(myFunction(2,7));
// console.log(myFunction(2,7));
// output:9 
// output:9 
// output:9   


// impure fn
// let total=0
// const myFunction=(a,b)=>{   
//         total=total+a+b
//         return total
//     }
    
//     console.log(myFunction(2,7));
//     console.log(myFunction(2,7));
//     console.log(myFunction(2,7));
    
//     output:9
//     output:18
//     output:27
// ***************************find the index
// const arr=["A","B","C","D","A","A"]
// console.log(arr.indexOf("A",-1))
// output:5
// ***************************asending order
// const arr=[1,200,6,9]
// arr.sort((a,b)=>a-b)
// console.log(arr);
// output 1,6,9,200


// const myValue=(str)=>{
// return str.sort()
// }
// console.log(myValue(["A","C","D","B","E"]));
// output:A,B,C,D,E

// const myValue=(str)=>{
// return str.sort().reverse()
// }
// console.log(myValue(["A","C","D","B","E"]));
// output:E,D,C,B,A

// const myValue=(str)=>{
// return str.split("").sort().join("")
// }
// console.log(myValue("ravi"));
// output:aivr

// let a=[[1],[2],[3],[4],[5]];
// console.log(a.length);
// output:5
// ***********************empty array
// const arr=[,,,]
// console.log(arr);
// output:[empty](3)

// ************************find the name of rollno 3
// const arr=[{name:"ravi",rollno:1},{name:"mukul",rollno:2},{name:"jashan",rollno:3},{name:"manish",rollno:4}]
//  const value=arr.filter((curElem)=>curElem.rollno===3)
// console.log(value);
// output:jashan















