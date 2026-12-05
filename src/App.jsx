import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import MaterialPage from './pages/material-page';

/**
 * App 컴포넌트 - 전체 페이지 레이아웃 (중앙 정렬)
 */
function App() {
  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        py: { xs: 2, md: 4 },
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="lg" sx={{ py: 4, px: { xs: 2, md: 3 } }}>
        <MaterialPage />
      </Container>
    </Box>
  );
}

export default App;
