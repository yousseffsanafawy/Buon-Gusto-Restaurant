document.getElementById("loginBtn").addEventListener("click", function () {
    var modal = bootstrap.Modal.getInstance(document.getElementById('exampleModal'));
    modal.hide();

    alert("Login Successful!");
});


document.getElementById("showMessageBtn").addEventListener("click", function () {
    const msg = document.getElementById("sideMessage");
    msg.style.display = "flex";

});
document.getElementById("addOrderBtn").addEventListener("click", function () {
    const msg2 = document.getElementById("orderMessage");
    msg2.style.display = "flex";

});