import { test, expect } from "vitest";
import { soma } from "./soma";

test("soma 2 + 3", () => expect(soma(2, 3)).toBe(5));