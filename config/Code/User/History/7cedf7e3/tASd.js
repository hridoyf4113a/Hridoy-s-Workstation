let m = 100;

function outer() {
  let n = 200;

  function inner() {
    let o = 300;
    console.log(m, n, o);
  }

  inner();
}

outer();
