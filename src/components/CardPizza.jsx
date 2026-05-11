const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card pizza-card">
      <img src={img} className="card-img-top pizza-img" alt={`Pizza ${name}`} />

      <div className="card-body">
        <h5 className="card-title">Pizza {name}</h5>
      </div>

      <div className="card-body text-center border-top border-bottom">
        <p className="mb-2 text-muted">Ingredientes:</p>

        <ul className="list-unstyled mb-0">
          {ingredients.map((ingredient, index) => (
            <li key={index}>🍕 {ingredient}</li>
          ))}
        </ul>
      </div>

      <div className="card-body text-center border-bottom">
        <h5 className="mb-0">Precio: ${price.toLocaleString('es-CL')}</h5>
      </div>

      <div className="card-body d-flex justify-content-around">
        <button className="btn btn-outline-secondary btn-sm">Ver más 👀</button>
        <button className="btn btn-dark btn-sm">Añadir 🛒</button>
      </div>
    </div>
  );
};

export default CardPizza;