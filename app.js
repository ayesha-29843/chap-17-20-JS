//DECLARE & INITIALIZE AN EMPTY MULTIDIMENSIONOL ARRAY.
//(ARRAY OF ARRAYS)

var multiArray = [];

//DECLARE & INITIALIZE MULTIDIMENSIONOL ARRAY RESRESENT THE FOLLOWING MATRIX.
//0 1 2 3
//1 0 1 2
//2 1 0 1

var matrixArray = [[0,1,2,3],[1,0,1,2],[2,1,0,1]];
document.write(matrixArray);

//WRITE A PROGRAM TO PRINT NUMBERIC COUNTING FROM 1 TO 10 .

for(var i=1; i<=10; i++){
    document.write(i);
}

//WRITE A PROGRAM TO PRINT MULTIPLICATION TABLE OF ANY NUMBER USING FOR LOOP.TABLE NUMBER & LENGTH SHOULD BE TAKEN AS AN INPUT FROM USER.

var tableNumber = prompt("Enter the number for multiplication table:");
var tableLength = prompt("Enter the length of multiplication table:");
console.log("Multiplication Table of " + tableNumber);
for(var i=1; i<=tableLength; i++){
    document.write(tableNumber + " x " + i + " = " + (tableNumber * i));
}

//WRITE A PROGRAM TO PRINT ITEMS OF THE FOLLOWING ARRAY USING FOR LOOP:

var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for(var i=0; i<fruits.length; i++){
    document.write(fruits[i]);
}


//GENERATE THE FOLLOWING SERIES IN YOUR BROWSER. SEE EXAMPLE OUTPUT.
//a. COUNTING: 1,2,3,4,5,6,7,8,9,10
//b. REVERSE COUNTING: 10,9,8,7,6,5,4,3,2,1
//c. EVEN: 0,2,4,6,8,10,12,14,16,18,20
//d. ODD: 1,3,5,7,9,11,13,15,17,19
//e. SERIES: 2k,4k,6k,8k,10k,12k,14k,16k,18k,20k

document.write("COUNTING:");
for(var i=1; i<=10; i++)
{
    document.write(i);
}
document.write("REVERSE COUNTING:");
for(var i=10; i>=1; i--)
{
    document.write(i);
}
document.write("EVEN NUMBERS:");
for(var i=0; i<=20; i+=2)
{
    document.write(i);
}
document.write("ODD NUMBERS:");
for(var i=1; i<=19; i+=2)
{
    document.write(i);
}
document.write("SERIES:");
for(var i=2; i<=20; i+=2)
{
    document.write(i + "k");
}

//You have an array A = ["cake", "apple pie", "cookie", "chips", "patties"].
//Write a program to enable "search by user input" in an array.
//After searching, prompt the user whether the given item is found in the list or not.Example:

var bakeryName = "Jannat's Bakery";
alert("<h1> Welcome to </h1> " + bakeryName);
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt(" Welcome to " + bakeryName + ". What do you want to order sir/ma'am?? ");
var found = false;
for(var i=0; i<A.length; i++)
   {
    if(A[i] === userInput)
    {
        found = true;
        break;
    }
   }
if(found)
   {
    alert("Yes, " + userInput + " is available in our bakery .");
   }
   else{

    alert("No, " + userInput + " is not available in our bakery.......WE ARE SORRY");
   }

//WRITE A PROGRAM TO IDENTIFY THE LARGEST NUMBER IN THE GIVEN ARRAY.

var numbers = [24, 53, 78, 91, 12];
var largest = numbers[0];
for(var i=1; i<numbers.length; i++)
{
    if(numbers[i] > largest)
    {
        largest = numbers[i];
    }
}
document.write("The largest number is " + largest);

//WRITE A PROGRAM TO IDENTIFY THE SMALLEST NUMBER IN THE GIVEN ARRAY.

var numbers = [24, 53, 78, 91, 12];
var smallest = numbers[0];
for(var i=1; i<numbers.length; i++)
{
    if(numbers[i] < smallest)
    {
        smallest = numbers[i];
    }
}
document.write("The smallest number is " + smallest);

//WRITE A PROGRAM TO PRINT MULTIPLES OF 5 RANGING 1 TO 100.

document.write("Multiples of 5 from 1 to 100:");
for(var i=5; i<=100; i+=5)
{
    document.write(i);
}


//-------------------------------THE END---------------------------------//