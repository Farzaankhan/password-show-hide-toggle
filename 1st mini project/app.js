let int = document.getElementById("input");

function check() {
    if (int.type === "password") {
        int.type = "text";
    }else{
        int.type = "password";

    }
}