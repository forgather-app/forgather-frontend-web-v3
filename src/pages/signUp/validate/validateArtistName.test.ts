import { describe, expect, it } from "vitest";
import { CONSTRAINTS } from "@/constants/constraints";
import {
  ARTIST_NAME_MAX_LENGTH_ERROR,
  validateArtistName,
  validateArtistNameMaxLength,
} from "./validateArtistName";

describe("validateArtistName", () => {
  const max = CONSTRAINTS.SIGN_UP.ARTIST_NAME_MAX_LENGTH;

  it("공백 제외 값이 있고 최대 길이 이하면 true를 반환한다", () => {
    expect(validateArtistName("작가")).toBe(true);
  });

  it("빈 문자열이면 false를 반환한다", () => {
    expect(validateArtistName("")).toBe(false);
  });

  it("공백만 있으면 false를 반환한다", () => {
    expect(validateArtistName("   ")).toBe(false);
  });

  it("최대 길이를 초과하면 false를 반환한다", () => {
    expect(validateArtistName("a".repeat(max + 1))).toBe(false);
  });
});

describe("validateArtistNameMaxLength", () => {
  const max = CONSTRAINTS.SIGN_UP.ARTIST_NAME_MAX_LENGTH;

  it("최대 길이 이하면 true를 반환한다", () => {
    expect(validateArtistNameMaxLength("a".repeat(max))).toBe(true);
  });

  it("최대 길이를 초과하면 에러 메시지를 반환한다", () => {
    expect(validateArtistNameMaxLength("a".repeat(max + 1))).toBe(
      ARTIST_NAME_MAX_LENGTH_ERROR,
    );
  });

  it("그래핌(예: 이모지) 단위로 글자 수를 센다", () => {
    expect(validateArtistNameMaxLength("😀".repeat(max + 1))).toBe(
      ARTIST_NAME_MAX_LENGTH_ERROR,
    );
    expect(validateArtistNameMaxLength("😀".repeat(max))).toBe(true);
  });
});
