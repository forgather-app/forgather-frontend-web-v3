import { isAxiosError } from "axios";
import { useState } from "react";
// 백엔드 스펙의 operationId가 "request"로 너무 일반적이라 이름 없이 생성되어 use 시점에 별칭을 준다
import {
  useRequest as useExportSpacePdf,
  useGetUsage,
} from "@/api/generated/space-스페이스";
import {
  type ApiResponseExportSpacePdfResponse,
  ApiResponseExportSpacePdfResponseCode,
  type ApiResponseSpacePdfExportUsageResponse,
} from "@/api/model";
import GuestbookExportSuccessIcon from "@/assets/images/guestbook_export_success.svg?react";
import Button from "@/components/@common/Button/Button";
import TextField from "@/components/@common/TextField/TextField";
import NavigationBarLayout from "@/components/layout/NavigationBarLayout/NavigationBarLayout";
import { ERROR_MESSAGES } from "@/constants/error";
import useSnackBar from "@/hooks/@common/useSnackBar";
import { isValidEmail } from "@/utils/isValidEmail";
import * as S from "./GuestbookExportPage.styles";

export interface GuestbookExportPageProps {
  /** 스페이스 ID */
  spaceId: string;
  /** 뒤로가기(또는 완료 후 확인) 핸들러 */
  onBack: () => void;
}

const GuestbookExportPage = ({ spaceId, onBack }: GuestbookExportPageProps) => {
  const { showSnackBar } = useSnackBar();
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { mutate: exportSpacePdf, isPending } = useExportSpacePdf();
  const { data: usage } = useGetUsage({
    query: {
      select: (response) =>
        // TODO: 응답 content-type이 `*/*`로 내려와 orval이 실제 스키마 대신 Blob으로 추론함 — 백엔드가 application/json으로 명시하면 캐스팅 제거 가능
        (response as unknown as ApiResponseSpacePdfExportUsageResponse).data,
    },
  });

  const trimmedEmail = email.trim();
  const hasError = trimmedEmail.length > 0 && !isValidEmail(trimmedEmail);
  const hasUsage = usage?.count !== undefined && usage?.limit !== undefined;
  const remaining = hasUsage
    ? Math.max((usage.limit ?? 0) - (usage.count ?? 0), 0)
    : undefined;
  const isLimitReached = hasUsage && remaining === 0;
  const isSendDisabled =
    trimmedEmail.length === 0 || hasError || isPending || isLimitReached;

  const handleSubmit = () => {
    if (isSendDisabled) return;

    exportSpacePdf(
      { spaceCode: spaceId, data: { email: trimmedEmail } },
      {
        onSuccess: () => setIsSubmitted(true),
        onError: (error) => {
          const code =
            isAxiosError(error) && error.response?.status === 400
              ? (error.response.data as ApiResponseExportSpacePdfResponse).code
              : undefined;

          if (code === ApiResponseExportSpacePdfResponseCode.BAD_REQUEST) {
            showSnackBar(
              ERROR_MESSAGES.GUEST_BOOK_EXPORT_LIMIT_EXCEEDED,
              "error",
            );
            return;
          }

          showSnackBar(ERROR_MESSAGES.GUEST_BOOK_EXPORT_FAILED, "error");
        },
      },
    );
  };

  if (isSubmitted) {
    return (
      <S.CompleteWrapper>
        <S.CompleteContent>
          <S.IconArea aria-hidden="true">
            <GuestbookExportSuccessIcon width={64} height={64} />
          </S.IconArea>
          <S.CompleteTitle>방명록이 전송되었습니다!</S.CompleteTitle>
          <S.CompleteDescription>
            {"이메일이 도착하기까지\n3분 정도 걸릴 수 있어요."}
          </S.CompleteDescription>
        </S.CompleteContent>
        <S.Footer>
          <Button variant="tertiary" text="확인" onClick={onBack} />
        </S.Footer>
      </S.CompleteWrapper>
    );
  }

  return (
    <NavigationBarLayout title="방명록 내보내기" onBackClick={onBack}>
      <S.PageWrapper>
        <S.Title>{"방명록을 받을\n이메일을 입력해주세요."}</S.Title>
        <S.DescriptionGroup>
          <S.Description>
            현재까지 쌓인 방명록을 하나의 pdf로 내보내요.
          </S.Description>
          {hasUsage && (
            <S.UsageText>
              오늘 <S.UsageHighlight>{remaining}번</S.UsageHighlight> 더 내보낼
              수 있어요.
            </S.UsageText>
          )}
        </S.DescriptionGroup>
        <S.FieldGroup>
          <S.LabelRow>
            <S.FieldLabel>이메일</S.FieldLabel>
            <S.RequiredDot aria-hidden="true" />
          </S.LabelRow>
          <TextField
            variant="count"
            size="large"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="이메일을 입력해주세요."
            errorMessage={hasError ? "이메일 주소를 확인해주세요." : undefined}
            disabled={isPending}
            aria-label="전송받을 이메일"
          />
        </S.FieldGroup>
        <S.Footer>
          <Button
            variant="tertiary"
            text="전송하기"
            onClick={handleSubmit}
            disabled={isSendDisabled}
          />
        </S.Footer>
      </S.PageWrapper>
    </NavigationBarLayout>
  );
};

export default GuestbookExportPage;
