function outer() {
  const name = "Tony Stark";

  function inner() {
    console.log(name);
  }
  inner();

}
outer();