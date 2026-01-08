//create an empty array here

function getfood() {
    //directly save the value into local storage
    localStorage.setItem('food',document.getElementBydId('food').value)
    location.href = "page2.html"
}
