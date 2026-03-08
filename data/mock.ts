export const MOCK_DATA = {
  aquarium: {
    dimensions: [10, 6, 4], // width, height, depth
    waterColor: "#3EC6B6",
    scumColor: "#4CD3A1",
    pebblesColor: "#F7F9FB",
  },
  fish: [
    {
      id: "orangefish",
      name: "Clownfish",
      color: "#FF8A65",
      stripes: "#FFFFFF",
      behavior: "stays bottom-right",
    },
    {
      id: "bluefish",
      name: "Blue Tang",
      color: "#5DA9FF",
      fins: "#FFFF00",
      behavior: "slow random, interactive",
    }
  ],
  decorations: {
    shipwreck: {
      label: "seabench",
      color: "#8B6DFF",
    },
    plant: {
      color: "#4CD3A1",
      behavior: "sways, draggable",
    }
  }
};
