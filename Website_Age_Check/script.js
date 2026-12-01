function ageChecker(){
    let age=Number(document.getElementById("inputBox").value)
    let put = document.getElementById("putValue")

    if(age == ""){
        return 
    }
    else if(age>=18){
        put.textContent = "You are allowed"
    }
    else if(age==0){
        put.textContent = "You are Born now"
    }
    else{
        put.textContent = "You are not allowed"
    }
}