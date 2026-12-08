// SelectionToWork design tokens. Accents come from the four figures in the logo;
// text-on-white uses the darker "ink" variants so contrast stays above 4.5:1.
export const stwPalette = {
  navy: '#0F2A4A', navyDeep: '#0B213B', navyActive: '#1C3A60',
  blue: '#3C56A6', blueInk: '#2F4790', blueSoft: '#E6EBF7',
  green: '#45BD88', greenInk: '#1F7A52', greenSoft: '#E2F5EC',
  orange: '#E67A25', orangeInk: '#A3500F', orangeSoft: '#FCEEDF',
  red: '#E8513A', redInk: '#B23A25', redSoft: '#FDE9E5',
};

export const crmTokens = {
  color: {
    primary: stwPalette.blue, primaryHover: stwPalette.blueInk, primarySoft: stwPalette.blueSoft,
    background: '#F5F7FA', surface: '#ffffff', surfaceMuted: '#F8FAFC', border: '#E3E8EF', borderStrong: '#D5DCE6',
    text: stwPalette.navy, textMuted: '#5B6B80', sidebar: stwPalette.navy, sidebarHover: stwPalette.navyActive,
    success: stwPalette.greenInk, warning: stwPalette.orange, danger: stwPalette.redInk,
  },
  radius: { sm: '8px', md: '10px', lg: '14px', xl: '20px', pill: '999px' },
  shadow: { xs: '0 1px 2px rgba(15, 42, 74, 0.05)', sm: '0 6px 18px rgba(15, 42, 74, 0.06)', md: '0 24px 60px rgba(15, 42, 74, 0.18)' },
  spacing: { xs: '4px', sm: '8px', md: '12px', lg: '16px', xl: '24px', xxl: '32px' },
  typography: {
    family: 'Barlow, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    display: '"Barlow Semi Condensed", Barlow, system-ui, sans-serif',
  },
};
export const modernLightTheme = { primaryColor: crmTokens.color.primary, applicationBackground: crmTokens.color.background, applicationColor: crmTokens.color.text, backgroundColor: crmTokens.color.surface, borderBoxBgColor: crmTokens.color.surface, color: crmTokens.color.text, borderColor: crmTokens.color.border, inputBorderColor: crmTokens.color.borderStrong, boxShadowColor: 'rgba(15, 42, 74, 0.10)', opacity: 1, titleColor: crmTokens.color.text, subTitleColor: crmTokens.color.textMuted, textShadowColor: 'transparent', tableHoverColor: crmTokens.color.surfaceMuted, tableHoverFontColor: crmTokens.color.text, tokens: crmTokens };
export const modernDarkTheme = { ...modernLightTheme, applicationBackground: '#0b1120', applicationColor: '#e5e7eb', backgroundColor: '#111827', borderBoxBgColor: '#111827', color: '#e5e7eb', borderColor: '#1f2937', inputBorderColor: '#334155', boxShadowColor: 'rgba(0, 0, 0, 0.40)', titleColor: '#f8fafc', subTitleColor: '#94a3b8', tableHoverColor: '#172554', tableHoverFontColor: '#f8fafc' };
export const normalizeTheme = (theme = {}) => ({ ...modernLightTheme, ...theme, tokens: { ...crmTokens, ...(theme.tokens || {}) } });
export const createAntdTheme = (theme = modernLightTheme) => {
  const active = normalizeTheme(theme);
  const primary = active.primaryColor || crmTokens.color.primary;
  return {
    token: {
      colorPrimary: primary, colorLink: stwPalette.blueInk, colorSuccess: stwPalette.greenInk, colorWarning: stwPalette.orange, colorError: stwPalette.redInk,
      colorBgLayout: active.applicationBackground || crmTokens.color.background, colorBgContainer: active.backgroundColor || crmTokens.color.surface,
      colorText: active.color || crmTokens.color.text, colorTextSecondary: active.subTitleColor || crmTokens.color.textMuted,
      colorBorder: active.inputBorderColor || crmTokens.color.borderStrong, colorBorderSecondary: crmTokens.color.border,
      borderRadius: 10, borderRadiusLG: 14, fontFamily: crmTokens.typography.family, fontSize: 15, boxShadow: crmTokens.shadow.sm, controlHeight: 40,
    },
    components: {
      Button: { borderRadius: 10, controlHeight: 40, fontWeight: 600, primaryShadow: 'none' },
      Card: { borderRadiusLG: 14, paddingLG: 22 },
      Table: { headerBg: '#F8FAFC', headerColor: '#5B6B80', rowHoverBg: '#F8FAFC', borderColor: '#EEF1F6' },
      Modal: { borderRadiusLG: 16, titleFontSize: 22 },
      Drawer: { colorBgElevated: '#ffffff' },
      Input: { borderRadius: 10, controlHeight: 40 },
      Select: { borderRadius: 10, controlHeight: 40 },
      DatePicker: { borderRadius: 10, controlHeight: 40 },
      Tabs: { itemSelectedColor: stwPalette.navy, inkBarColor: primary, titleFontSize: 15 },
      Tag: { borderRadiusSM: 999 },
    },
  };
};
