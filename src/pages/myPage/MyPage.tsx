import { useTheme } from "@emotion/react";
// import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useGetProfileSuspense } from "@/api/generated/host-호스트";
// import {
//   getGetSettingQueryKey,
//   useGetSettingSuspense,
//   useUpdateSetting,
// } from "@/api/generated/notification-알림";
import type {
  ApiResponseHostProfileResponse,
  // ApiResponseNotificationSettingResponse,
} from "@/api/model";
import IcChevronRight from "@/assets/icons/ic_chevron_right.svg?react";
import IcEdit from "@/assets/icons/ic_edit.svg?react";
import IcLink from "@/assets/icons/ic_link.svg?react";
import LogoWordmark from "@/assets/icons/logos/logo_wordmark.svg?react";
import Divider from "@/components/@common/Divider/Divider";
import ProfileImage from "@/components/@common/ProfileImage/ProfileImage";
// import Toggle from "@/components/@common/Toggle/Toggle";
import NavigationBarLayout from "@/components/layout/NavigationBarLayout/NavigationBarLayout";
// import { ERROR_MESSAGES } from "@/constants/error";
import useFlowBack from "@/hooks/@common/useFlowBack";
// import useSnackBar from "@/hooks/@common/useSnackBar";
import { getAppVersion } from "@/utils/getClientHeaders";
import { getImageUrl } from "@/utils/getImageUrl";
import { linkifyText } from "@/utils/linkifyText";
import LogoutModal from "./components/LogoutModal/LogoutModal";
import WithdrawModal from "./components/WithdrawModal/WithdrawModal";
import * as S from "./MyPage.styles";

const MyPage = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const flowBack = useFlowBack();
  // const queryClient = useQueryClient();
  // const { showSnackBar } = useSnackBar();
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  // 이 페이지는 _appOnly 라우트 하위라 항상 앱 WebView UA를 통해 접근되므로
  // getClientHeaders와 동일한 방식으로 네이티브 빌드 버전을 읽을 수 있다.
  const appVersion = getAppVersion(navigator.userAgent);
  const { data: profile } = useGetProfileSuspense({
    query: {
      select: (response) =>
        (response as unknown as ApiResponseHostProfileResponse).data,
    },
  });
  // const { data: notificationSetting } = useGetSettingSuspense({
  //   query: {
  //     select: (response) =>
  //       (response as unknown as ApiResponseNotificationSettingResponse).data,
  //   },
  // });
  // const { mutate: updateSetting, isPending: isUpdatingSetting } =
  //   useUpdateSetting();

  // const isNotificationEnabled = notificationSetting?.pushEnabled ?? true;

  // const handleToggleNotification = (checked: boolean) => {
  //   if (isUpdatingSetting) return;

  //   updateSetting(
  //     { data: { pushEnabled: checked } },
  //     {
  //       onSuccess: () =>
  //         queryClient.invalidateQueries({
  //           queryKey: getGetSettingQueryKey(),
  //         }),
  //       onError: () =>
  //         showSnackBar(
  //           ERROR_MESSAGES.NOTIFICATION_SETTING_UPDATE_FAILED,
  //           "error",
  //         ),
  //     },
  //   );
  // };

  const pictureUrl = profile?.photoPath ? getImageUrl(profile.photoPath) : "";
  const nickname = profile?.nickname ?? "";
  const introduction = profile?.introduction ?? "";
  const linkUrl = profile?.linkUrl ?? "";

  return (
    <NavigationBarLayout
      title="마이페이지"
      onBackClick={() => flowBack({ to: "/home" })}
      rightContent={
        <S.EditIconWrapper>
          <IcEdit width={32} height={32} aria-hidden="true" />
        </S.EditIconWrapper>
      }
      rightAriaLabel="프로필 수정"
      onRightClick={() => navigate({ to: "/my-page/edit" })}
    >
      <S.ProfileSection>
        <S.ProfileRow>
          <ProfileImage src={pictureUrl} size={40} />
          <S.NameRow>
            <S.Name>{nickname}</S.Name>
            <S.NameSuffix>작가님</S.NameSuffix>
          </S.NameRow>
        </S.ProfileRow>
        <S.IntroBlock>
          <S.IntroText>{linkifyText(introduction)}</S.IntroText>
          {linkUrl && (
            <S.ContactLink
              href={linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="링크 열기"
            >
              <IcLink aria-hidden="true" />
              <S.ContactLinkText>{linkUrl}</S.ContactLinkText>
            </S.ContactLink>
          )}
        </S.IntroBlock>
      </S.ProfileSection>

      <Divider color={theme.colors.gray.gray600} height={12} />

      <S.MenuList>
        {/* TODO : 푸시알림 도입 이후 주석 해제 */}
        {/* <li>
          <S.MenuRow>
            <span>알림 설정</span>
            <Toggle
              checked={isNotificationEnabled}
              onChange={handleToggleNotification}
              disabled={isUpdatingSetting}
              ariaLabel="알림 설정"
            />
          </S.MenuRow>
        </li> */}
        <li>
          <S.MenuButton
            type="button"
            onClick={() => navigate({ to: "/my-page/notices" })}
          >
            공지사항
            <IcChevronRight aria-hidden="true" />
          </S.MenuButton>
        </li>
        <li>
          <S.MenuButton
            type="button"
            onClick={() => navigate({ to: "/my-page/terms" })}
          >
            서비스 이용 약관
            <IcChevronRight aria-hidden="true" />
          </S.MenuButton>
        </li>
        <li>
          <S.MenuRow>
            <span>앱 버전</span>
            <span>{appVersion ? `v${appVersion}` : "-"}</span>
          </S.MenuRow>
        </li>
        <li>
          <S.MenuButton
            type="button"
            onClick={() => setIsLogoutModalOpen(true)}
          >
            로그아웃
            <IcChevronRight aria-hidden="true" />
          </S.MenuButton>
        </li>
      </S.MenuList>

      <S.Footer>
        <S.FooterLinks>
          <S.InquiryButton
            type="button"
            onClick={() => {
              window.open(
                "https://pf.kakao.com/_rHNtn",
                "_blank",
                "noopener,noreferrer",
              );
            }}
          >
            문의하기
          </S.InquiryButton>
          <S.WithdrawButton
            type="button"
            onClick={() => setIsWithdrawModalOpen(true)}
          >
            탈퇴하기
          </S.WithdrawButton>
        </S.FooterLinks>
        <S.FooterInfo>
          <S.Copyright>© 2025 Forgather. All rights reserved.</S.Copyright>
          <LogoWordmark aria-hidden="true" />
        </S.FooterInfo>
      </S.Footer>

      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
      />

      <WithdrawModal
        isOpen={isWithdrawModalOpen}
        onClose={() => setIsWithdrawModalOpen(false)}
      />
    </NavigationBarLayout>
  );
};

export default MyPage;
