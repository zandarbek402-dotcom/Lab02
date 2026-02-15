// Reusable Card component

function Card({ title, children, className = "" }) {

  return (
    <article className={`card ${className}`}>
      <h3 className="card-title">{title}</h3>
      <div className="card-body">
        {children}
      </div>
    </article>
  );
}

export default Card;
