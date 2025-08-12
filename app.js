function m(a) {
  let result = +a;
  let m =a;
  function results(input) {
    if (input === "=") {
      return result;
    }
    if (["+", "-", "*", "/"].includes(input)) {
      m = input;
    } else {
      let num = +input;
      if (m === "+") result += num;
      if (m === "-") result -= num;
      if (m === "*") result *= num;
      if (m === "/") result /= num;
    }
    return results;
  }
  return results;
}
console.log(m("5")("+")("4")("="));