import Cell from "./Cell";

export default function PeriodicTable() {
  const table = [
    [
      { number: 1, symbol: "H", mass: "1.008" },
      { colSpan: 16 },
      { number: 2, symbol: "He", mass: "4.0026" },
    ],

    [
      { number: 3, symbol: "Li", mass: "6.94" },
      { number: 4, symbol: "Be", mass: "9.0122" },
      { colSpan: 10 },
      { number: 5, symbol: "B", mass: "10.81" },
      { number: 6, symbol: "C", mass: "12.011" },
      { number: 7, symbol: "N", mass: "14.007" },
      { number: 8, symbol: "O", mass: "15.999" },
      { number: 9, symbol: "F", mass: "18.998" },
      { number: 10, symbol: "Ne", mass: "20.180" },
    ],

    [
      { number: 11, symbol: "Na", mass: "22.990" },
      { number: 12, symbol: "Mg", mass: "24.305" },
      { colSpan: 10 },
      { number: 13, symbol: "Al", mass: "26.982" },
      { number: 14, symbol: "Si", mass: "28.085" },
      { number: 15, symbol: "P", mass: "30.974" },
      { number: 16, symbol: "S", mass: "32.06" },
      { number: 17, symbol: "Cl", mass: "35.45" },
      { number: 18, symbol: "Ar", mass: "39.948" },
    ],

    [
      { number: 19, symbol: "K", mass: "39.098" },
      { number: 20, symbol: "Ca", mass: "40.078" },
      { number: 21, symbol: "Sc", mass: "44.956" },
      { number: 22, symbol: "Ti", mass: "47.867" },
      { number: 23, symbol: "V", mass: "50.942" },
      { number: 24, symbol: "Cr", mass: "51.996" },
      { number: 25, symbol: "Mn", mass: "54.938" },
      { number: 26, symbol: "Fe", mass: "55.845" },
      { number: 27, symbol: "Co", mass: "58.933" },
      { number: 28, symbol: "Ni", mass: "58.693" },
      { number: 29, symbol: "Cu", mass: "63.546" },
      { number: 30, symbol: "Zn", mass: "65.38" },
      { number: 31, symbol: "Ga", mass: "69.723" },
      { number: 32, symbol: "Ge", mass: "72.63" },
      { number: 33, symbol: "As", mass: "74.922" },
      { number: 34, symbol: "Se", mass: "78.971" },
      { number: 35, symbol: "Br", mass: "79.904" },
      { number: 36, symbol: "Kr", mass: "83.798" },
    ],

    [
      { number: 37, symbol: "Rb", mass: "85.468" },
      { number: 38, symbol: "Sr", mass: "87.62" },
      { number: 39, symbol: "Y", mass: "88.906" },
      { number: 40, symbol: "Zr", mass: "91.224" },
      { number: 41, symbol: "Nb", mass: "92.906" },
      { number: 42, symbol: "Mo", mass: "95.95" },
      { number: 43, symbol: "Tc", mass: "98" },
      { number: 44, symbol: "Ru", mass: "101.07" },
      { number: 45, symbol: "Rh", mass: "102.91" },
      { number: 46, symbol: "Pd", mass: "106.42" },
      { number: 47, symbol: "Ag", mass: "107.87" },
      { number: 48, symbol: "Cd", mass: "112.41" },
      { number: 49, symbol: "In", mass: "114.82" },
      { number: 50, symbol: "Sn", mass: "118.71" },
      { number: 51, symbol: "Sb", mass: "121.76" },
      { number: 52, symbol: "Te", mass: "127.60" },
      { number: 53, symbol: "I", mass: "126.90" },
      { number: 54, symbol: "Xe", mass: "131.29" },
    ],

    // You can continue same pattern for rest rows...
  ];

  return (
    <>
      <h2>Periodic Table of the Elements</h2>

      <table border="1">
        <tbody>
          {table.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <Cell key={j} element={cell} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}