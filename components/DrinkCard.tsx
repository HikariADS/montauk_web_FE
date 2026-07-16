type DrinkCardProps = {
  name: string;
  description: string;
  price: string;
  imageClass: string;
};

export function DrinkCard({ name, description, price, imageClass }: DrinkCardProps) {
  return (
    <article className="drink-card">
      <div className={`drink-image ${imageClass}`} />
      <div className="drink-content">
        <div>
          <h3>{name}</h3>
          <p>{description}</p>
          <strong>{price}</strong>
        </div>
        <button aria-label={`View ${name}`}>+</button>
      </div>
    </article>
  );
}
