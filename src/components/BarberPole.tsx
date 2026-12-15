/** The shop's sign. The stripes turn when the page opens and come to rest; with reduced motion they stand still. */
export function BarberPole() {
  return (
    <div aria-hidden="true" className="pole">
      <div className="pole-cap" />
      <div className="pole-glass">
        <div className="pole-stripes" />
      </div>
      <div className="pole-cap pole-cap-end" />
    </div>
  );
}
