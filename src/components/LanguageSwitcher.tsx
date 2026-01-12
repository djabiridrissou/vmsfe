import React from 'react';
import { Dropdown, Button } from 'antd';
import { GlobalOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';
import type { MenuProps } from 'antd';

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const items: MenuProps['items'] = [
    {
      key: 'en',
      label: (
        <div onClick={() => changeLanguage('en')} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span>🇬🇧</span>
          <span>English</span>
        </div>
      ),
    },
    {
      key: 'fr',
      label: (
        <div onClick={() => changeLanguage('fr')} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span>🇫🇷</span>
          <span>Français</span>
        </div>
      ),
    },
  ];

  const getCurrentLanguageLabel = () => {
    const lang = i18n.language || 'en';
    return lang === 'fr' ? '🇫🇷 FR' : '🇬🇧 EN';
  };

  return (
    <Dropdown menu={{ items }} trigger={['click']} placement="bottomRight">
      <Button icon={<GlobalOutlined />} style={{ border: 'none', background: 'transparent' }}>
        {getCurrentLanguageLabel()}
      </Button>
    </Dropdown>
  );
};

export default LanguageSwitcher;
