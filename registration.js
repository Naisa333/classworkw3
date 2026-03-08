





let form=getelementById('signupform')
let fullName=getelementById('fullName')
let userName=getelementById('userName')
let phoneNumber=getelementById('phoneNumber')
let email=getelementById('email')
let role=getelementById('role')
let passWord=getelementById('password')
let confimPassword=getelementById('confrmPassword')
let message=document.getElementById('message')

//we now go to form handling
form.addEventListener('submit',  function(event){
    event.preventDefault()//prevents page refreshing before it submits it
let fullName=getelementById('fullName').value.trim();
let userName=getelementById('userName').value.trim();
let phoneNumber=getelementById('phoneNumber').value.trim();
let email=getelementById('email').value;
let role=getelementById('role').value.trim();
let passWord=getelementById('password').value;
let confimPassword=getelementById('confrmPassword').value;
message.textContent=''; //this one is for clearing message
message.className='message'
//the if statement is for validating
//we are now going to validate patterns
if(!fullName|| !email || passWord || !confimPassword){
message.textContent= 'All fields are requred'
message.classList.add('error')//error changes the div to red 
return
}
if(passWord !==confimPassword){
message.textContent= 'passwords dont match'
message.classList.add('error')//error changes the div to red 
return
}
if (phoneNumder.length<10){
message.textContent= 'phone number is incorrect.'
message.classList.add('error')//error changes the div to red 
return
}
if (!role){
    message.textContent = "please select a user role"
}
};

let user = {
fullName: fullName
userName: userName
phoneNumber: phoneNumber
email:email
role: role
};
console.log('Newparkease:',user)




