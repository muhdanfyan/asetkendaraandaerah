import { RouterProvider } from 'react-router-dom';
import { ConfigProvider, App as AntApp } from 'antd';
import idID from 'antd/locale/id_ID';
import { router } from '@/routes';
import { lightTheme, darkTheme } from '@/config/theme';
import { useThemeStore } from '@/stores';
import '@/styles/global.css';

function App() {
  const { mode } = useThemeStore();

  return (
    <ConfigProvider
      theme={mode === 'dark' ? darkTheme : lightTheme}
      locale={idID}
    >
      <AntApp>
        <RouterProvider router={router} />
      </AntApp>
    </ConfigProvider>
  );
}

export default App;
