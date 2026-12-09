import { render, screen, fireEvent } from "@testing-library/react";
import App from "../src/App";
import { modules } from "../src/content/lessons";
import { normalize, searchCourse } from "../src/lib/search";
import { resetProgress } from "../src/lib/progress";

beforeEach(() => resetProgress());

describe("searchCourse", () => {
  it("ignores quote marks, niqqud and final letters", () => {
    expect(normalize('עו"ס')).toBe(normalize("עוס"));
    expect(normalize("שָׁלוֹם")).toBe("שלומ");
  });

  it("finds a word in a step script, in course order of relevance", () => {
    const hits = searchCourse(modules, "מתורגמן");
    expect(hits.length).toBeGreaterThan(0);
    expect(hits[0].snippet).toContain("מתורגמן");
  });

  it("puts title matches first and needs every typed word", () => {
    expect(searchCourse(modules, "פעוטות")[0].stepTitle).toContain("פעוטות");
    expect(searchCourse(modules, "מתורגמן קסם")).toEqual([]);
  });

  it("returns nothing for one letter", () => {
    expect(searchCourse(modules, "ו")).toEqual([]);
  });
});

describe("search dialog", () => {
  it("opens from the header, and a result jumps to its step", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "חיפוש" }));
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "מתורגמן" } });
    const first = searchCourse(modules, "מתורגמן")[0];
    fireEvent.click(screen.getAllByRole("option")[0].querySelector("button")!);
    expect(screen.queryByRole("searchbox")).toBeNull();
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(first.stepTitle);
  });

  it("opens with Ctrl+K", () => {
    render(<App />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(screen.getByRole("searchbox")).toBeInTheDocument();
  });
});
