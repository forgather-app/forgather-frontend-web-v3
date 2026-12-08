import styled from "@emotion/styled";

export const PageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 40px;
`;

export const Title = styled.h1`
  ${({ theme }) => ({ ...theme.typography.title1 })};
  color: ${({ theme }) => theme.colors.gray.gray50};
  padding: 0 16px;
  white-space: pre-line;
`;

export const DescriptionGroup = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px 16px 0;
`;

export const Description = styled.p`
  ${({ theme }) => ({ ...theme.typography.body4 })};
  color: ${({ theme }) => theme.colors.gray.gray200};
`;

export const UsageText = styled.p`
  ${({ theme }) => ({ ...theme.typography.body4 })};
  color: ${({ theme }) => theme.colors.gray.gray200};
`;

export const UsageHighlight = styled.span`
  color: ${({ theme }) => theme.colors.main.purple200};
`;

export const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 40px 16px 120px;
`;

export const LabelRow = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const FieldLabel = styled.span`
  ${({ theme }) => ({ ...theme.typography.label })};
  color: ${({ theme }) => theme.colors.gray.gray200};
`;

export const RequiredDot = styled.span`
  flex-shrink: 0;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.semantic.alertRed};
`;

export const Footer = styled.footer`
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  padding: 16px ${({ theme }) => theme.layout.sidePadding}px
    calc(16px + ${({ theme }) => theme.layout.safeArea.bottom});
  background: linear-gradient(
    0deg,
    ${({ theme }) => theme.colors.gray.gray700} 38%,
    transparent 100%
  );
  z-index: ${({ theme }) => theme.layout.zIndex.bottomSheet};
`;

export const CompleteWrapper = styled.div`
  display: flex;
  flex-direction: column;
  min-height: calc(
    100dvh - ${({ theme }) => theme.layout.safeArea.top} -
      ${({ theme }) => theme.layout.safeArea.bottom}
  );
  padding-bottom: 120px;
  background-color: ${({ theme }) => theme.colors.gray.gray700};
`;

export const CompleteContent = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 0 16px;
  text-align: center;
`;

export const IconArea = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const CompleteTitle = styled.h1`
  ${({ theme }) => ({ ...theme.typography.title1 })};
  color: ${({ theme }) => theme.colors.gray.gray50};
`;

export const CompleteDescription = styled.p`
  ${({ theme }) => ({ ...theme.typography.body4 })};
  color: ${({ theme }) => theme.colors.gray.gray200};
  white-space: pre-line;
`;
