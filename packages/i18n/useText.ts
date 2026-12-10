import { useTranslation } from 'react-i18next';

/** Every translation key of the portfolio is written here. Screens use the names. */
export function useText() {
  const { t, i18n } = useTranslation();
  return {
    LANGUAGE: i18n.language,
    changeLanguage: (code: string) => i18n.changeLanguage(code),

    PAGE_TITLE: t('META.TITLE'),
    PAGE_DESCRIPTION: t('META.DESCRIPTION'),

    NAV_HOME: t('NAV.HOME'),
    NAV_EXPERIENCE: t('NAV.EXPERIENCE'),
    NAV_CONSOLE: t('NAV.CONSOLE'),
    NAV_THEME: t('NAV.THEME'),
    NAV_LANGUAGE: t('NAV.LANGUAGE'),

    NAME: t('HOME.TITLE'),
    HEADLINE: t('HOME.HEADLINE'),
    SUMMARY: t('HOME.SUMMARY'),
    TRY_DEMO: t('HOME.CTA'),
    EMAIL_ME: t('HOME.EMAIL'),
    LINKEDIN: t('HOME.LINKEDIN'),

    highlight: (id: string) => t(`HIGHLIGHTS.${id}`),
    highlightDetail: (id: string) => t(`HIGHLIGHTS.${id}_DETAIL`),

    EXPERIENCE: t('EXPERIENCE.TITLE'),
    COMPANY: t('EXPERIENCE.COMPANY'),
    role: (role: string) => t(`EXPERIENCE.${role}.ROLE`),
    achievement: (role: string, id: string) => t(`EXPERIENCE.${role}.${id}`),
    achievementDetail: (role: string, id: string) => t(`EXPERIENCE.${role}.${id}_DETAIL`),

    SKILLS: t('SKILLS.TITLE'),
    skillGroup: (id: string) => t(`SKILLS.${id}`),
    // Product names such as "Docker" are not keys and are shown as they are.
    skill: (item: string) => (item.startsWith('SKILLS.') ? t(item) : item),

    ACADEMIC_JOURNEY: t('EDUCATION.TITLE'),
    degree: (id: string) => t(`EDUCATION.${id}`),
    degreeLocation: (id: string) => t(`EDUCATION.${id}_LOCATION`),
    degreeDetail: (id: string) => t(`EDUCATION.${id}_DETAIL`),

    PUBLICATION: t('EDUCATION.PUBLICATION_TITLE'),
    PUBLICATION_PUBLISHER: t('EDUCATION.PUBLICATION_LABEL'),
    PUBLICATION_NAME: t('EDUCATION.PUBLICATION'),
    PUBLICATION_LINK: t('EDUCATION.PUBLICATION_LINK'),

    DEMO_LOAD_ERROR: t('REMOTE.ERROR'),
    RELOAD: t('REMOTE.RETRY'),
  };
}
