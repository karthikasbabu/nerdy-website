import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ContentPage from "./ContentPage";

test("scrolls to story section when button clicked", async () => {
  const scrollIntoViewMock = jest.fn();

  const div = document.createElement("div");
  div.id = "story";
  div.scrollIntoView = scrollIntoViewMock;

  document.body.appendChild(div);

  render(<ContentPage />);

  const btn = screen.getByRole("button", {
    name: /Get to Know Us/i,
  });

  await userEvent.click(btn);

  expect(scrollIntoViewMock).toHaveBeenCalled();
});