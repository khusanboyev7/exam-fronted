import { useNavigate } from "react-router-dom";

export const useAppNavigation = () => {
  const navigate = useNavigate();

  return {
    // Home
    boshSahifa: () => navigate("/"),

    // Navbar Top
    kompaniya: () => navigate("/o-kompanii"),
    dostavka: () => navigate("/dostavka"),
    vozvrat: () => navigate("/vozvrat"),
    garantiya: () => navigate("/garantii"),
    kontaktlar: () => navigate("/kontakty"),
    blog: () => navigate("/blog"),

    // Navbar Main
    katalog: () => navigate("/katalog"),
    korzina: () => navigate("/korzina"),
    favorites: () => navigate("/favorites"),
  };
};
