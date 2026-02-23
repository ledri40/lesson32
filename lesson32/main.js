var text = "The best school in the world is Digital School";
var result = text.search(/Digital School/);
document.getElementById("result2").innerHTML=result;

var text = "The best school in the world is Digital School";
var result = text.replace(/Digital School/,"Another School");
document.getElementById("result2").innerHTML=result;

var text = "abcdef";
var regex = new RegExp('abc')
document.getElementById("result4").innerHTML=regex.test(regex);

var text = "My school i the best school";
var regex = /school/g;
document.getElementById("result5").innerHTML=text.match(regex);

var text = "The best school in the world is Digital School";
regex = /i/g;
document.getElementById("result6").innerHTML=text.match(regex);



var text = "The best school in the world is Digital School";
var regex = /[abc]/g;
document.getElementById("result7").innerHTML=text.match(regex);

var text = "Digital school is in the top 10 best's schools in the world";
var regex = /[0-9]/g;
document.getElementById("result8").innerHTML=text.match(regex);

var text = "The best school in the world is Digital School";
var regex = /[top|best|school]/g;
document.getElementById("result9").innerHTML=text.match(regex);

var text = "100 percent";
var regex = /\d/g;
document.getElementById("result10").innerHTML = text.match(regex);

var text = "The best school in the world is Digital School";
var regex = /\s/g;
document.getElementById("result11").innerHTML = text.match(regex);

var text = "Heeey,how are you!";
var regex = /e+/g;
document.getElementById("result12").innerHTML = text.match(regex);

 var text = "hey , hi , hiii";
 var regex = /hi?/g;
 document.getElementById("result13").innerHTML = text.match(regex);

 // /o{3}/g --- gjeje shkronjen o qe shfaqet 3 her rresht
 // /o{3,5}/g --- 3 deri ne 5 her 
 // /end$/g ------ gjeje fjalen end ene fund te stringut
 // /^cat/ gjeje cat ne fillim te stringut
 