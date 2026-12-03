import { Container, Eyebrow, Heading, SectionIntro, Subheading } from "./styles";
import Card from "../Card";
import Modal from "../Modal";
import { Restaurant } from "../../services/api";
import { useSelector } from "react-redux";
import { RootReducer } from "../../store";

type Props = {
  listFor: "restaurant" | "dish";
  restaurants: Restaurant[];
};

const List = ({ listFor, restaurants }: Props) => {
  const { restaurant } = useSelector(
    (state: RootReducer) => state.selectedRestaurant
  );

  const { dish } = useSelector((state: RootReducer) => state.selectedDish);

  return (
    <div className="container">
      <SectionIntro>
        <Eyebrow>{listFor === "restaurant" ? "Escolhas do Efood" : "Cardápio"}</Eyebrow>
        <Heading>
          {listFor === "restaurant"
            ? "Descubra seu próximo favorito"
            : "Feito para deixar seu dia mais gostoso"}
        </Heading>
        <Subheading>
          {listFor === "restaurant"
            ? "Restaurantes especiais, bons ingredientes e novos sabores para explorar."
            : "Escolha um prato para ver os detalhes e adicionar ao seu pedido."}
        </Subheading>
      </SectionIntro>
      <Container $list={listFor}>
        {listFor === "restaurant" &&
          restaurants.map((restaurant) => (
            <Card
              key={restaurant.id}
              listFor="restaurant"
              id={restaurant.id}
              titulo={restaurant.titulo}
              destacado={restaurant.destacado}
              tipo={restaurant.tipo}
              avaliacao={restaurant.avaliacao}
              descricao={restaurant.descricao}
              capa={restaurant.capa}
              cardapio={restaurant.cardapio}
            />
          ))}

        {listFor === "dish" &&
          restaurant?.cardapio.map((dishe) => (
            <Card
              key={dishe.id}
              listFor="dish"
              id={dishe.id}
              foto={dishe.foto}
              nome={dishe.nome}
              descricao={dishe.descricao}
              porcao={dishe.porcao}
              preco={dishe.preco}
            />
          ))}
      </Container>

      {dish && (
        <Modal
          id={dish.id}
          foto={dish.foto}
          nome={dish.nome}
          descricao={dish.descricao}
          preco={dish.preco}
          porcao={dish.porcao}
        />
      )}
    </div>
  );
};

export default List;
