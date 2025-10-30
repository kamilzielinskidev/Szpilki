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
    ],
  },
  konczyna_gorna: {
    title: "Kończyna górna",
    items: [],
  },
};
