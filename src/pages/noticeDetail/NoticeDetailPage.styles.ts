import styled from "@emotion/styled";
import { selectableText } from "@/styles/mixins";

export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 24px 0 16px;
`;

export const Chip = styled.span`
  ${({ theme }) => ({ ...theme.typography.subBody2 })};
  align-self: flex-start;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: ${({ theme }) => theme.colors.gray.white};
  color: ${({ theme }) => theme.colors.gray.gray600};
`;

export const Title = styled.h1`
  ${({ theme }) => ({ ...theme.typography.heading1 })};
  color: ${({ theme }) => theme.colors.gray.white};
  ${selectableText};
`;

export const DateText = styled.p`
  ${({ theme }) => ({ ...theme.typography.subBody })};
  /* TODO: 토큰 없음 - Body 14/R(400) — subBody가 14px/500이라 font-weight만 덮어씀 */
  font-weight: 400;
  color: ${({ theme }) => theme.colors.gray.gray300};
`;

export const Content = styled.p`
  ${({ theme }) => ({ ...theme.typography.body4 })};
  color: ${({ theme }) => theme.colors.gray.gray100};
  white-space: pre-line;
  padding-bottom: 40px;
  ${selectableText};
`;
