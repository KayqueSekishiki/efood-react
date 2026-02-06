import { useDispatch, useSelector } from "react-redux";
import {
  Container,
  Tags,
  Tag,
  ImageContainer,
  InfosContainer,
  NameContainer,
  RateContainer,
  Description,
} from "./styles";

import star from "../../assets/star.svg";
import Button from "../Button";
import { Dish } from "../../services/api";
import { RootReducer } from "../../store";
import { selectRestaurant } from "../../store/reducers/selectedRestaurant";
import { selectDish } from "../../store/reducers/selectedDish";
import { open } from "../../store/reducers/detailsModal";

type RestaurantCardProps = {
  listFor: "restaurant";
  id: number;
  titulo: string;
  destacado: boolean;
  tipo: string;
  avaliacao: number;
  descricao: string;
  capa: string;
  cardapio: Dish[];
};

type DishesCardProps = {
  listFor: "dish";
  id: number;
  foto: string;
  nome: string;
  descricao: string;
  porcao: string;
  preco: number;
};

type Props = RestaurantCardProps | DishesCardProps;

export const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

export const formatNameForUrl = (name: string) =>
  name.trim().replace(/\s+/g, "-").toLowerCase();

const Card = (props: Props) => {
  const { listFor } = props;

  const { restaurant } = useSelector(
    (state: RootReducer) => state.selectedRestaurant
  );

  const dispatch = useDispatch();

  const openModal = () => dispatch(open());

  const renderRestaurantCard = ({
    id,
    titulo,
    capa,
    destacado,
    tipo,
    avaliacao,
    descricao,
    cardapio,
  }: RestaurantCardProps) => (
    <Container $listFor="restaurant">
      <ImageContainer
        $listFor="restaurant"
        style={{ backgroundImage: `url(${capa})` }}
      >
        <Tags>
          {destacado && <Tag>Destaque do Dia</Tag>}
          <Tag>{capitalize(tipo)}</Tag>
        </Tags>
      </ImageContainer>

      <InfosContainer $listFor="restaurant">
        <NameContainer>
          <span>{titulo}</span>
          <RateContainer>
            <span>{avaliacao}</span>
            <img src={star} alt="classificação" />
          </RateContainer>
        </NameContainer>

        <Description $listFor="restaurant">{descricao}</Description>

        <Button
          buttonFor="restaurant"
          text="Saiba mais"
          as="link"
          to={`/perfil/${formatNameForUrl(titulo)}`}
          onClick={() =>
            dispatch(
              selectRestaurant({
                id,
                titulo,
                destacado,
                descricao,
                tipo,
                avaliacao,
                capa,
                cardapio,
              })
            )
          }
        />
      </InfosContainer>
    </Container>
  );

  const renderDishCard = ({
    id,
    foto,
    nome,
    descricao,
    porcao,
    preco,
  }: DishesCardProps) => (
    <Container $listFor="dish">
      <ImageContainer
        $listFor="dish"
        style={{ backgroundImage: `url(${foto})` }}
      />

      <InfosContainer $listFor="dish">
        <NameContainer>
          <span>{nome}</span>
        </NameContainer>

        <Description $listFor="dish">{descricao}</Description>

        <Button
          buttonFor="dish"
          text="Mais detalhes"
          as="link"
          to={`/perfil/${formatNameForUrl(
            restaurant!.titulo
          )}/${formatNameForUrl(nome)}`}
          onClick={() => {
            dispatch(
              selectDish({
                id,
                foto,
                nome,
                descricao,
                porcao,
                preco,
              })
            );
            openModal();
          }}
        />
      </InfosContainer>
    </Container>
  );

  if (listFor === "restaurant") {
    return renderRestaurantCard(props);
  }

  if (listFor === "dish") {
    return renderDishCard(props);
  }

  return null;
};

export default Card;
