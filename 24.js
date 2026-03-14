export default function handler(req, res) {
  const nums = (req.query.nums || "").split(",").map(Number);

  function solve(nums) {
    const ops = ["+", "-", "*", "/"];
    const perm = (arr) => {
      if (arr.length === 1) return [arr];
      let res = [];
      for (let i = 0; i < arr.length; i++) {
        let rest = perm(arr.slice(0,i).concat(arr.slice(i+1)));
        for (let r of rest) res.push([arr[i]].concat(r));
      }
      return res;
    };

    const ps = perm(nums);

    for (let p of ps) {
      for (let a of ops)
      for (let b of ops)
      for (let c of ops) {

        let e1 = `(${p[0]}${a}${p[1]})${b}${p[2]}${c}${p[3]}`;
        let e2 = `(${p[0]}${a}${p[1]})${b}(${p[2]}${c}${p[3]})`;

        try {
          if (Math.abs(eval(e1) - 24) < 0.001) return e1;
          if (Math.abs(eval(e2) - 24) < 0.001) return e2;
        } catch {}
      }
    }

    return "No solution";
  }

  const result = solve(nums);

  res.status(200).json({
    nums,
    expression: result
  });
}
