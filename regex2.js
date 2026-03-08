//let regEx=/this is a mercedes benz/; or
let parttern=/ mercedes /;
let validator1 = parttern.test('this is a mercedes benz g wagon')
let validator2 = parttern.test('this is a toyota')
console.log(validator1)
console.log(validator2)
//any word in small letters ,string, one, or more characters
//a string hs a begining and end, the begining has a current an apostlophe
let parttern2 = /^[a-z]+$/
let validator3 = parttern.test('mark-x')
let validator4 = parttern.test('vitz')
let validator5 = parttern.test('audi')
let validator6 = parttern.test('volkswagon')
console.log(validator3, validator4,validator5,validator6)
//simpl regular expressions.
let emailpattern1 = /^[a-z]+@+[a-z]+\.+[a-z]$/ //doesnt cater for numbers 
let emailpattern2 = /S+@+S+\.+S+/ 
let emailpattern3 =/^[^\S@]+@[^\S@]+\.[^\S@]$ / //email begins and ends with character 
//let sentence ='Alpha said ,\'we love you.\'';
//console.log(sentence)
//let shoppinglist = 'this is  my shopping list,\n 1.sugar, \n2.pads,\n 3. Nickers'
//console.log(shoppinglist)