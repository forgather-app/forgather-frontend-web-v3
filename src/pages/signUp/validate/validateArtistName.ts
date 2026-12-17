import { CONSTRAINTS } from "@/constants/constraints";
import { getGraphemeLength } from "@/utils/getGraphemeLength";

export const ARTIST_NAME_MAX_LENGTH_ERROR = `${CONSTRAINTS.SIGN_UP.ARTIST_NAME_MAX_LENGTH}자 이내로 입력해주세요.`;

export const validateArtistName = (name: string): boolean => {
  const length = getGraphemeLength(name.trim());
  return length > 0 && length <= CONSTRAINTS.SIGN_UP.ARTIST_NAME_MAX_LENGTH;
};

/** react-hook-form validate 규칙과 동일한 true | string 패턴 — 글자 수 초과 시 에러 메시지 즉시 노출용 */
export const validateArtistNameMaxLength = (name: string): true | string =>
  getGraphemeLength(name) <= CONSTRAINTS.SIGN_UP.ARTIST_NAME_MAX_LENGTH ||
  ARTIST_NAME_MAX_LENGTH_ERROR;
