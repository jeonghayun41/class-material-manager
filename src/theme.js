import { createTheme } from '@mui/material/styles';

/**
 * 어린이집 수업 자료함 테마
 * - 따뜻하고 부드러운 파스텔 톤
 * - 한글 가독성을 위한 시스템 한글 폰트 우선 적용
 */
const theme = createTheme({
  palette: {
    primary: {
      main: '#ff8a65',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#4db6ac',
      contrastText: '#ffffff',
    },
    background: {
      default: '#fff8f0',
      paper: '#ffffff',
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
    button: {
      fontWeight: 600,
    },
  },
  spacing: 8,
});

export default theme;
