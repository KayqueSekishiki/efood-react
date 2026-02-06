import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";

import Cart from "../../components/Cart";
import Header from "../../components/Header";
import Hero from "../../components/Hero";
import List from "../../components/List";

import { useGetRestaurantsQuery } from "../../services/api";
import { selectRestaurant } from "../../store/reducers/selectedRestaurant";
import { formatNameForUrl } from "../../components/Card";

const Perfil = () => {
  const { restaurant: restaurantParam } = useParams();
  const dispatch = useDispatch();

  const { data: restaurants } = useGetRestaurantsQuery();

  const restaurant = restaurants?.find(
    (r) => formatNameForUrl(r.titulo) === restaurantParam
  );

  useEffect(() => {
    if (restaurant) {
      dispatch(selectRestaurant(restaurant));
    }
  }, [restaurant, dispatch]);

  if (!restaurant) {
    return <h4>Carregando...</h4>;
  }

  return (
    <>
      <Header headerFor="perfil" />
      <Hero />
      <List listFor="dish" restaurants={[restaurant]} />
      <Cart />
    </>
  );
};

export default Perfil;
