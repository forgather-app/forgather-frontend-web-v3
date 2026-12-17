import styled from "@emotion/styled";

export const List = styled.div`
  display: flex;
  flex-direction: column;
  margin: 0 calc(-1 * ${({ theme }) => theme.layout.sidePadding}px);
  padding-top: 8px;
`;

export const Group = styled.section`
  display: flex;
  flex-direction: column;
  gap: 8px;

  & + & {
    margin-top: 16px;
  }
`;

export const DateLabel = styled.p`
  ${({ theme }) => ({ ...theme.typography.caption })};
  color: ${({ theme }) => theme.colors.gray.gray300};
  padding: 0 ${({ theme }) => theme.layout.sidePadding}px;
`;

export const EmptyState = styled.div`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding-top: 120px;
`;

export const EmptyStateText = styled.p`
  ${({ theme }) => ({ ...theme.typography.subBody })};
  color: ${({ theme }) => theme.colors.gray.gray300};
`;
