import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Button } from "@components/atoms";
import { ListItem } from "@components/molecules";

const COMPONENT_COUNT = 1_000;
const PERFORMANCE_BUDGET_MS = 5_000;

describe("component load performance", () => {
  it("renders and updates 1,000 buttons within the performance budget", () => {
    const startedAt = performance.now();
    const view = render(
      <>
        {Array.from({ length: COMPONENT_COUNT }, (_, index) => (
          <Button key={index}>Action {index}</Button>
        ))}
      </>,
    );

    expect(screen.getAllByRole("button")).toHaveLength(COMPONENT_COUNT);

    view.rerender(
      <>
        {Array.from({ length: COMPONENT_COUNT }, (_, index) => (
          <Button key={index} variant="secondary">
            Updated {index}
          </Button>
        ))}
      </>,
    );

    const elapsedMilliseconds = performance.now() - startedAt;
    expect(
      screen.getByRole("button", { name: "Updated 999" }),
    ).toBeInTheDocument();
    expect(elapsedMilliseconds).toBeLessThan(PERFORMANCE_BUDGET_MS);
  });

  it("renders 1,000 interactive list items without exceeding the budget", () => {
    const startedAt = performance.now();
    render(
      <>
        {Array.from({ length: COMPONENT_COUNT }, (_, index) => (
          <ListItem
            key={index}
            onClick={() => undefined}
            title={`Item ${index}`}
          />
        ))}
      </>,
    );

    expect(screen.getAllByRole("button")).toHaveLength(COMPONENT_COUNT);
    expect(performance.now() - startedAt).toBeLessThan(PERFORMANCE_BUDGET_MS);
  });
});
