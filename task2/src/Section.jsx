// Section component
// Uses fragment and accepts title + children

function Section({ title, children }) {
  return (
    <>
      <h2 className="section-title">{title}</h2>
      {children}
    </>
  );
}

export default Section;
