import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';

/**
 * AppHeader 컴포넌트 - 사이트 제목과 자료 등록 버튼
 *
 * Props:
 * @param {number} totalCount - 등록된 전체 자료 수 [Required]
 * @param {function} onAddClick - '자료 등록' 버튼 클릭 시 실행할 함수 [Required]
 *
 * Example usage:
 * <AppHeader totalCount={ 12 } onAddClick={ handleOpen } />
 */
function AppHeader({ totalCount, onAddClick }) {
  return (
    <Box
      component="header"
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: { xs: 'flex-start', sm: 'center' },
        justifyContent: 'space-between',
        gap: 2,
        mb: { xs: 3, md: 4 },
      }}
    >
      <Box>
        <Typography
          variant="h1"
          sx={{ fontSize: { xs: '1.75rem', md: '2.5rem' }, lineHeight: 1.3, color: 'text.primary' }}
        >
          🧸 우리반 수업 자료함
        </Typography>
        <Typography sx={{ mt: 1, color: 'text.secondary', fontSize: { xs: '0.95rem', md: '1.05rem' } }}>
          지금까지 모은 수업 자료 { totalCount }개
        </Typography>
      </Box>
      <Button
        variant="contained"
        size="large"
        startIcon={ <AddIcon /> }
        onClick={ onAddClick }
        sx={{ width: { xs: '100%', sm: 'auto' }, borderRadius: 999, px: 3 }}
      >
        자료 등록
      </Button>
    </Box>
  );
}

export default AppHeader;
