import styled from "@emotion/styled";
import IcOutside from "@/assets/icons/ic_outside.svg?react";
import { shouldForwardProp } from "@/utils/shouldForwardProp";

export const Row = styled("button", { shouldForwardProp })<{
  $isHighlighted: boolean;
}>`
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: 12px 16px;
  text-align: left;
  background-color: ${({ theme, $isHighlighted }) =>
    $isHighlighted ? theme.colors.gray.gray600 : "transparent"};
`;

export const IconBox = styled("span", { shouldForwardProp })<{
  $isHighlighted: boolean;
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background-color: ${({ theme, $isHighlighted }) =>
    $isHighlighted ? theme.colors.gray.gray700 : theme.colors.gray.gray600};
  color: ${({ theme, $isHighlighted }) =>
    $isHighlighted ? theme.colors.gray.gray200 : theme.colors.gray.gray400};
`;

export const TextGroup = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
`;

export const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
`;

export const Title = styled.p`
  ${({ theme }) => ({ ...theme.typography.subBody })};
  /* TODO: 토큰 없음 - Body 14/R(400) — subBody가 14px/500이라 font-weight만 덮어씀 */
  font-weight: 400;
  color: ${({ theme }) => theme.colors.gray.gray50};
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const Body = styled.p`
  ${({ theme }) => ({ ...theme.typography.subBody })};
  /* TODO: 토큰 없음 - Body 14/R(400) — subBody가 14px/500이라 font-weight만 덮어씀 */
  font-weight: 400;
  color: ${({ theme }) => theme.colors.gray.gray200};
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
`;

export const Time = styled.span`
  ${({ theme }) => ({ ...theme.typography.caption })};
  color: ${({ theme }) => theme.colors.gray.gray300};
  margin-top: 4px;
`;

export const OutsideIcon = styled(IcOutside)`
  flex-shrink: 0;
  color: ${({ theme }) => theme.colors.gray.white};
`;
