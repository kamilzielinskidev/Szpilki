export type Data = Record<
  string,
  { title: string; items: { img: string; id: string; definition: string }[] }
>;

export const data: Data = {
  konczyna_dolna: {
    title: "Kończyna dolna",
    items: [
      {
        img: "kość_udowa_krętarz_większy",
        id: "kretarz_większy",
        definition: "Krętarz większy",
      },
      {
        img: "kość_udowa_krętarz_mniejszy",
        id: "kretarz_mniejszy",
        definition: "Krętarz mniejszy",
      },
      {
        img: "kość_udowa_głowa_kości_udowej",
        id: "glowa_kości_udowej",
        definition: "Głowa kości udowej",
      },
      {
        img: "kość_udowa_kresa_chropawa",
        id: "kresa_chropawa",
        definition: "Kresa chropawa",
      },
      {
        img: "kość_udowa_dołek_głowy_kości_udowej",
        id: "dołek_głowy_kości_udowej",
        definition: "Dołek głowy kości udowej",
      },
      {
        img: "kość_udowa_szyjka_kości_udowej",
        id: "szyjka_kości_udowej",
        definition: "Szyjka kości udowej",
      },
      {
        img: "kość_udowa_kłykieć_przyśrodkowy",
        id: "kłykieć_przyśrodkowy",
        definition: "Kłykieć przyśrodkowy",
      },
      {
        img: "kość_udowa_kłykieć_boczny",
        id: "kłykieć_boczny",
        definition: "Kłykieć boczny",
      },
    ],
  },
  konczyna_gorna: {
    title: "Kończyna górna",
    items: [],
  },
};
