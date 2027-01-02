// Calculator expression engine: tokenizer + recursive-descent parser.
// No eval / Function. Supports + - * / ^ ! % ( ) pi e, trig/log/root
// functions, implicit multiplication (2pi, 3(1+2), (1+2)(3+4)).
(function (root) {
  "use strict";

  var FUNCS = ["asin", "acos", "atan", "sin", "cos", "tan", "ln", "log", "sqrt", "abs"];

  function tokenize(src) {
    var s = String(src)
      .replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-")
      .replace(/π/g, "pi").replace(/√/g, "sqrt").replace(/,/g, "");
    var toks = [];
    var i = 0;
    while (i < s.length) {
      var c = s[i];
      if (c === " " || c === "\t") { i++; continue; }
      if (/[0-9.]/.test(c)) {
        var m = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(s.slice(i));
        if (!m) throw new Error("Bad number");
        toks.push({ t: "num", v: parseFloat(m[0]) });
        i += m[0].length;
        continue;
      }
      if (/[a-zA-Z]/.test(c)) {
        var rest = s.slice(i).toLowerCase();
        var fn = null;
        for (var k = 0; k < FUNCS.length; k++) {
          if (rest.indexOf(FUNCS[k]) === 0) { fn = FUNCS[k]; break; }
        }
        if (fn) { toks.push({ t: "fn", v: fn }); i += fn.length; continue; }
        if (rest.indexOf("pi") === 0) { toks.push({ t: "num", v: Math.PI }); i += 2; continue; }
        if (rest[0] === "e") { toks.push({ t: "num", v: Math.E }); i += 1; continue; }
        throw new Error("Unknown name");
      }
      if ("+-*/^!%()".indexOf(c) >= 0) { toks.push({ t: c }); i++; continue; }
      throw new Error("Bad character: " + c);
    }
    return toks;
  }

  // Lanczos gamma, for factorial of non-integers.
  function gamma(z) {
    var p = [676.5203681218851, -1259.1392167224028, 771.32342877765313,
      -176.61502916214059, 12.507343278686905, -0.13857109526572012,
      9.9843695780195716e-6, 1.5056327351493116e-7];
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
    z -= 1;
    var x = 0.99999999999980993;
    for (var i = 0; i < p.length; i++) x += p[i] / (z + i + 1);
    var t = z + p.length - 0.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
  }
  function factorial(x) {
    if (x < 0 && Math.floor(x) === x) throw new Error("Factorial of negative");
    if (x > 170) throw new Error("Too large");
    if (Math.floor(x) === x) {
      var r = 1;
      for (var i = 2; i <= x; i++) r *= i;
      return r;
    }
    return gamma(x + 1);
  }

  function evaluate(src, opts) {
    var deg = !opts || opts.deg !== false;
    var toks = tokenize(src);
    if (!toks.length) throw new Error("Empty");
    var pos = 0;
    function peek() { return toks[pos]; }
    function next() { return toks[pos++]; }
    function expect(t) {
      if (!peek() || peek().t !== t) throw new Error("Missing " + t);
      pos++;
    }
    function finite(v) {
      if (typeof v !== "number" || isNaN(v)) throw new Error("Invalid input");
      if (!isFinite(v)) throw new Error("Too large");
      return v;
    }
    function applyFn(name, x) {
      var r;
      switch (name) {
        case "sin": r = Math.sin(deg ? x * Math.PI / 180 : x); break;
        case "cos": r = Math.cos(deg ? x * Math.PI / 180 : x); break;
        case "tan": {
          var a = deg ? x * Math.PI / 180 : x;
          if (Math.abs(Math.cos(a)) < 1e-15) throw new Error("Undefined");
          r = Math.tan(a); break;
        }
        case "asin":
          if (x < -1 || x > 1) throw new Error("Invalid input");
          r = Math.asin(x); if (deg) r = r * 180 / Math.PI; break;
        case "acos":
          if (x < -1 || x > 1) throw new Error("Invalid input");
          r = Math.acos(x); if (deg) r = r * 180 / Math.PI; break;
        case "atan": r = Math.atan(x); if (deg) r = r * 180 / Math.PI; break;
        case "ln": if (x <= 0) throw new Error("Invalid input"); r = Math.log(x); break;
        case "log": if (x <= 0) throw new Error("Invalid input"); r = Math.log10(x); break;
        case "sqrt": if (x < 0) throw new Error("Invalid input"); r = Math.sqrt(x); break;
        case "abs": r = Math.abs(x); break;
        default: throw new Error("Unknown function");
      }
      return finite(r);
    }
    function primary() {
      var tk = next();
      if (!tk) throw new Error("Incomplete");
      if (tk.t === "num") return tk.v;
      if (tk.t === "fn") {
        // function may take (expr) or a bare primary: sin 30, sqrt 9
        if (peek() && peek().t === "(") { next(); var v = expr(); expect(")"); return applyFn(tk.v, v); }
        return applyFn(tk.v, unary());
      }
      if (tk.t === "(") { var v2 = expr(); expect(")"); return v2; }
      throw new Error("Unexpected " + tk.t);
    }
    function postfix() {
      var v = primary();
      while (peek() && (peek().t === "!" || peek().t === "%")) {
        var op = next().t;
        v = op === "!" ? finite(factorial(v)) : v / 100;
      }
      return v;
    }
    function power() {
      var base = postfix();
      if (peek() && peek().t === "^") {
        next();
        var ex = unary(); // right-assoc, allows 2^-2
        if (base === 0 && ex < 0) throw new Error("Cannot divide by zero");
        if (base < 0 && Math.floor(ex) !== ex) throw new Error("Invalid input");
        return finite(Math.pow(base, ex));
      }
      return base;
    }
    function unary() {
      if (peek() && peek().t === "-") { next(); return -unary(); }
      if (peek() && peek().t === "+") { next(); return unary(); }
      return power();
    }
    function startsPrimary(tk) {
      return tk && (tk.t === "num" || tk.t === "fn" || tk.t === "(");
    }
    function term() {
      var v = unary();
      for (;;) {
        var tk = peek();
        if (tk && (tk.t === "*" || tk.t === "/")) {
          next();
          var rhs = unary();
          if (tk.t === "/") {
            if (rhs === 0) throw new Error("Cannot divide by zero");
            v = v / rhs;
          } else v = v * rhs;
          finite(v);
        } else if (startsPrimary(tk)) {
          v = finite(v * unary()); // implicit multiplication
        } else break;
      }
      return v;
    }
    function expr() {
      var v = term();
      while (peek() && (peek().t === "+" || peek().t === "-")) {
        var op = next().t;
        var rhs = term();
        v = finite(op === "+" ? v + rhs : v - rhs);
      }
      return v;
    }
    var out = expr();
    if (pos < toks.length) throw new Error("Unexpected " + toks[pos].t);
    return finite(out);
  }

  // Human display: thousands separators, 12 significant digits,
  // exponential only for very large / very small magnitudes.
  function formatNumber(v) {
    if (typeof v !== "number" || isNaN(v)) return "Error";
    if (!isFinite(v)) return v > 0 ? "Too large" : "-Too large";
    if (v === 0) return "0";
    var av = Math.abs(v);
    if (av >= 1e15 || av < 1e-9) {
      var e = v.toExponential(8).replace(/\.?0+e/, "e");
      return e;
    }
    var s = String(Number(v.toPrecision(12)));
    if (s.indexOf("e") >= 0) s = v.toFixed(10).replace(/\.?0+$/, "");
    var neg = s[0] === "-";
    if (neg) s = s.slice(1);
    var parts = s.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (neg ? "-" : "") + parts.join(".");
  }

  var api = { evaluate: evaluate, formatNumber: formatNumber, tokenize: tokenize };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.CalcEngine = api;
})(typeof window !== "undefined" ? window : globalThis);
