let bg = document.getElementById("bg");
    let savedColor = localStorage.getItem("color");
    if (savedColor) {
      bg.style.backgroundColor = savedColor;
    }
    function button1() {
      bg.style.backgroundColor = "red";
      localStorage.setItem("color", "red");
    }
    function button2() {
      bg.style.backgroundColor = "blue";
      localStorage.setItem("color", "blue");
    }
    function button3() {
      bg.style.backgroundColor = "purple";
    }
    function button4() {
      bg.style.backgroundColor = "yellow";
      localStorage.setItem("color", "yellow");
    }