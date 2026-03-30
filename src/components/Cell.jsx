export default function Cell({ element }) {
  if (!element) return <td></td>;

  if (element.colSpan) {
    return <td colSpan={element.colSpan}></td>;
  }

  return (
    <td>
      {element.number}
      <br />
      <b>{element.symbol}</b>
      <br />
      {element.mass}
    </td>
  );
}