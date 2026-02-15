import FragmentLayout from "./FragmentLayout";
import CombinedSection from "./CombinedSection";

function App() {
  return (
    <>
      <FragmentLayout />
      <CombinedSection />
    </>
  );
}

export default App;
// Card component
// Accepts title and children props

function Card({ title, children, className }) {

  const combinedClass = "card " + (className || "");

  return (
    <div className={combinedClass}>
      <h3>{title}</h3>
      <div>
        {children}
      </div>
    </div>
  );
}

export default Card;
