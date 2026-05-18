let p1 = "vertebrado", p2 = "mamifero", p3 = "onivoro";

if (p1 === "vertebrado") {
  if (p2 === "ave") {
    if (p3 === "carnivoro") {
      console.log("aguia")
    } else {
      console.log("pomba");
    }
  } else if (p2 === "mamifero") {
    if (p3 === "onivoro") {
      console.log("homem");
    }
    else if (p3 === "herbivoro") {
      console.log("vaca");
    }
    else {
      console.log("leao");
    }
  }
}