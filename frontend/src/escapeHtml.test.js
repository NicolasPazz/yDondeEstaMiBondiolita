import { escapeHtml } from "./escapeHtml";

test("leaves plain line names unchanged", () => {
  expect(escapeHtml("152A")).toBe("152A");
});

test("escapes HTML special characters", () => {
  expect(escapeHtml('<img src=x onerror="a">&\'')).toBe(
    "&lt;img src=x onerror=&quot;a&quot;&gt;&amp;&#39;"
  );
});

test("handles missing values", () => {
  expect(escapeHtml(undefined)).toBe("");
});
