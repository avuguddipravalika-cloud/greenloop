document.getElementById("registerForm").addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("name").value;
    const message = document.getElementById("message");
    message.innerHTML = ✅ Thank you, ${name}! Your GreenLoop registration is successful.;
    message.style.color = "green";
    this.reset();
});