let p = 1;

function shadow() {
  let p = 2;
  {
    let p = 3;
    console.log(p);
  }
  console.log(p);
}

shadow();
console.log(p);
