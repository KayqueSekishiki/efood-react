import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import logo from "../../assets/logo.svg";
import { Container, HeaderAction, HeaderBar, Eyebrow, Title } from "./styles";
import { RootReducer } from "../../store";
import { open } from "../../store/reducers/cart";
import { formatNameForUrl } from "../Card";

type Props = {
  headerFor: "home" | "perfil";
};

const Header = ({ headerFor }: Props) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { items } = useSelector((state: RootReducer) => state.cart);
  const { restaurant } = useSelector(
    (state: RootReducer) => state.selectedRestaurant
  );

  const navigateTo = (to: string) => {
    navigate(to);
  };

  const openCart = (url: string) => {
    dispatch(open());
    navigateTo(`/perfil/${formatNameForUrl(url)}`);
  };

  return (
    <Container $headerFor={headerFor}>
      <div className="container">
        {headerFor === "home" ? (
          <>
            <Link to={"/"}>
              <img src={logo} alt="Efood" />
            </Link>
            <Eyebrow>Seu próximo prato favorito</Eyebrow>
            <Title>Uma boa refeição muda o seu dia.</Title>
          </>
        ) : (
          <HeaderBar>
            <HeaderAction type="button" onClick={() => navigate("/")}>
              ← Restaurantes
            </HeaderAction>
            <Link to={"/"}>
              <img src={logo} alt="Efood" />
            </Link>
            <HeaderAction
              $prominent
              aria-label={`Abrir carrinho com ${items.length} itens`}
              type="button"
              onClick={() => restaurant && openCart(restaurant.titulo)}
            >
              Carrinho · {items.length}
            </HeaderAction>
          </HeaderBar>
        )}
      </div>
    </Container>
  );
};

export default Header;
