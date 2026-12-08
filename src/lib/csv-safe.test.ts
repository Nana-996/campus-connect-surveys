import { describe, expect, it } from "vitest";
import { toCsv } from "./csv-safe";

describe("spreadsheet export protection", () => {
  it("neutralizes a survey creator's formula in the header", () => {
    expect(toCsv([["=1+1", 'Question, "quoted"']])).toBe("\uFEFF'=1+1,\"Question, \"\"quoted\"\"\"\r\n");
  });
  it("neutralizes respondent-controlled demographics and answers", () => {
    expect(toCsv([["department", "year", "country", "age", "answer"],
      ["=1+1", "+2", "-3", "@SUM(1)", "\t=4"]])).toBe(
      "\uFEFFdepartment,year,country,age,answer\r\n'=1+1,'+2,'-3,'@SUM(1),'\t=4\r\n",
    );
  });
  it("keeps embedded quotes and line breaks inside a single cell", () => {
    expect(toCsv([[null, 'Pharmacy, "A"\r\nB', 2026]])).toBe('\uFEFF,"Pharmacy, ""A""\r\nB",2026\r\n');
  });
});