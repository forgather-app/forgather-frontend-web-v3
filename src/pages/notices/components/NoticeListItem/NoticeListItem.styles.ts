import styled from "@emotion/styled";

export const Row = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  min-height: 56px;
  padding: 12px 4px 12px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray.gray600};
  text-align: left;
  color: ${({ theme }) => theme.colors.gray.gray400};
`;

export const Content = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
`;

export const Chip = styled.span`
  ${({ theme }) => ({ ...theme.typography.subBody2 })};
  flex-shrink: 0;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: ${({ theme }) => theme.colors.gray.white};
  color: ${({ theme }) => theme.colors.gray.gray600};
`;

export const TextGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

export const Title = styled.p`
  ${({ theme }) => ({ ...theme.typography.subBody })};
  color: ${({ theme }) => theme.colors.gray.gray50};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const DateText = styled.span`
  ${({ theme }) => ({ ...theme.typography.caption })};
  color: ${({ theme }) => theme.colors.gray.gray300};
`;
