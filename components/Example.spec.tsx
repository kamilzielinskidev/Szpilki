import { render, screen } from "@testing-library/react-native";
import Example from "./Example";

describe("Example", () => {
  it("renders correctly", () => {
    render(<Example />);
    expect(screen.getByText("Szpilki app")).toBeOnTheScreen();
  });
});
