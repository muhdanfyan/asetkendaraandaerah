import type { ThemeConfig } from 'antd';

/**
 * SIMAKA-D Custom Theme Configuration
 * Based on Kota Baubau government branding
 */
export const lightTheme: ThemeConfig = {
    token: {
        // Primary colors - Inspiration Indigo
        colorPrimary: '#3D44B4',
        colorPrimaryBg: '#F0F2FF',
        colorPrimaryBgHover: '#E1E5FF',
        colorPrimaryBorder: '#C2C9FF',
        colorPrimaryBorderHover: '#9EA8FF',
        colorPrimaryHover: '#525AD8',
        colorPrimaryActive: '#2E35A0',
        colorPrimaryTextHover: '#525AD8',
        colorPrimaryText: '#3D44B4',
        colorPrimaryTextActive: '#2E35A0',

        // Success - Emerald Green
        colorSuccess: '#10B981',
        colorSuccessBg: '#ECFDF5',
        colorSuccessBorder: '#6EE7B7',

        // Warning - Amber
        colorWarning: '#F59E0B',
        colorWarningBg: '#FFFBEB',
        colorWarningBorder: '#FCD34D',

        // Error - Red
        colorError: '#EF4444',
        colorErrorBg: '#FEF2F2',
        colorErrorBorder: '#FCA5A5',

        // Info - Cyan
        colorInfo: '#06B6D4',
        colorInfoBg: '#ECFEFF',
        colorInfoBorder: '#67E8F9',

        // Layout
        colorBgLayout: '#F4F7FE',
        colorBgContainer: '#FFFFFF',
        colorBgElevated: '#FFFFFF',

        // Text
        colorText: '#1B2559',
        colorTextSecondary: '#A3AED0',
        colorTextTertiary: '#707EAE',

        // Border
        colorBorder: '#E2E8F0',
        colorBorderSecondary: '#F1F5F9',

        // Typography
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        fontSize: 14,
        fontSizeHeading1: 38,
        fontSizeHeading2: 30,
        fontSizeHeading3: 24,
        fontSizeHeading4: 20,
        fontSizeHeading5: 16,

        // Border Radius - Large rounded corners for modern look
        borderRadius: 12,
        borderRadiusLG: 20,
        borderRadiusSM: 8,
        borderRadiusXS: 4,

        // Spacing
        marginXS: 8,
        marginSM: 12,
        margin: 16,
        marginMD: 20,
        marginLG: 24,
        marginXL: 32,

        paddingXS: 8,
        paddingSM: 12,
        padding: 16,
        paddingMD: 20,
        paddingLG: 24,
        paddingXL: 32,

        // Box Shadow - Soft shadows
        boxShadow: '0 4px 25px rgba(0, 0, 0, 0.05)',
        boxShadowSecondary: '0 10px 40px rgba(0, 0, 0, 0.08)',

        // Motion
        motionDurationFast: '0.1s',
        motionDurationMid: '0.2s',
        motionDurationSlow: '0.3s',
        motionEaseInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    },
    components: {
        Layout: {
            headerBg: 'transparent',
            headerHeight: 72,
            headerPadding: '0 24px',
            siderBg: '#3D44B4',
            bodyBg: '#F4F7FE',
            triggerBg: '#2E35A0',
            triggerColor: '#FFFFFF',
        },
        Menu: {
            darkItemBg: 'transparent',
            darkItemColor: 'rgba(255, 255, 255, 0.7)',
            darkItemHoverColor: '#FFFFFF',
            darkItemHoverBg: 'rgba(255, 255, 255, 0.08)',
            darkItemSelectedBg: 'rgba(255, 255, 255, 0.15)',
            darkItemSelectedColor: '#FFFFFF',
            itemBorderRadius: 12,
            itemMarginInline: 12,
            iconSize: 20,
            collapsedIconSize: 20,
        },
        Card: {
            borderRadiusLG: 20,
            paddingLG: 24,
            boxShadowSecondary: '0 10px 40px rgba(0, 0, 0, 0.04)',
        },
        Button: {
            primaryShadow: '0 4px 14px rgba(61, 68, 180, 0.3)',
            borderRadius: 12,
            controlHeight: 44,
            controlHeightLG: 52,
            controlHeightSM: 36,
        },
        Input: {
            borderRadius: 12,
            controlHeight: 44,
            controlHeightLG: 52,
            controlHeightSM: 36,
            colorBgContainer: '#F4F7FE',
        },
        Table: {
            headerBg: 'transparent',
            headerColor: '#A3AED0',
            rowHoverBg: '#F4F7FE',
            borderRadius: 16,
        },
        Tag: {
            borderRadiusSM: 8,
        },
        Modal: {
            borderRadiusLG: 16,
            headerBg: '#FFFFFF',
            contentBg: '#FFFFFF',
        },
        Drawer: {
            borderRadiusLG: 16,
        },
        Notification: {
            borderRadiusLG: 12,
        },
        Message: {
            borderRadiusLG: 12,
        },
    },
};

/**
 * Dark theme configuration
 */
export const darkTheme: ThemeConfig = {
    token: {
        ...lightTheme.token,
        // Dark mode colors
        colorPrimary: '#3B82F6',
        colorPrimaryBg: '#1E3A5F',
        colorBgLayout: '#0F172A',
        colorBgContainer: '#1E293B',
        colorBgElevated: '#334155',
        colorText: '#F1F5F9',
        colorTextSecondary: '#94A3B8',
        colorTextTertiary: '#64748B',
        colorBorder: '#334155',
        colorBorderSecondary: '#1E293B',
    },
    components: {
        ...lightTheme.components,
        Layout: {
            headerBg: '#1E293B',
            headerHeight: 64,
            headerPadding: '0 24px',
            siderBg: '#0F172A',
            bodyBg: '#0F172A',
            triggerBg: '#1E40AF',
            triggerColor: '#FFFFFF',
        },
        Menu: {
            darkItemBg: '#0F172A',
            darkItemColor: 'rgba(255, 255, 255, 0.85)',
            darkItemHoverBg: 'rgba(255, 255, 255, 0.1)',
            darkItemSelectedBg: 'rgba(59, 130, 246, 0.3)',
            darkSubMenuItemBg: '#0F172A',
            itemBorderRadius: 8,
            itemMarginInline: 8,
            iconSize: 18,
            collapsedIconSize: 18,
        },
        Card: {
            borderRadiusLG: 12,
            paddingLG: 24,
        },
        Table: {
            headerBg: '#1E293B',
            headerColor: '#94A3B8',
            rowHoverBg: '#334155',
            borderRadius: 12,
        },
    },
};

/**
 * Glassmorphism CSS variables
 */
export const glassStyles = {
    glass: {
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
    },
    glassDark: {
        background: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
    },
};

export default lightTheme;
