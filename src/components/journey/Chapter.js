// The thread that runs from one section into the next, ending in a label that says what the section is.
export default function Chapter({ icon, children }) {
  return (
    <div className="jn-chapter">
      <span className="jn-thread" aria-hidden="true" />
      <p><span>{icon}</span>{children}</p>
    </div>
  );
}
