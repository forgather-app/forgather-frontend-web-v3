import styled from "@emotion/styled";

export const List = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 24px;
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

export const ScrollSentinel = styled.div`
  height: 1px;
`;
