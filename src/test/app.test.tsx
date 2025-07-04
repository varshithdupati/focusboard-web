import { fireEvent, render, screen } from "@testing-library/react";

import { App } from "../App";

describe("FocusBoard", () => {
  it("renders board columns", () => {
    render(<App />);
    expect(screen.getByText("Todo")).toBeTruthy();
    expect(screen.getByText("Doing")).toBeTruthy();
    expect(screen.getByText("Done")).toBeTruthy();
  });

  it("moves a task to done", () => {
    render(<App />);
    const picker = screen.getAllByDisplayValue("Todo")[0];
    fireEvent.change(picker, { target: { value: "Done" } });
    expect(screen.getAllByDisplayValue("Done").length).toBeGreaterThan(1);
  });

  it("keeps empty-state copy in sync", () => {
    render(<App />);
    const controls = screen.getAllByDisplayValue("Doing");
    fireEvent.change(controls[0], { target: { value: "Done" } });
    expect(screen.getByText("No cards yet")).toBeTruthy();
  });
});
