import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';

/**
 * EmptyState 컴포넌트 - 표시할 자료가 없을 때 안내
 *
 * Props:
 * @param {boolean} hasMaterials - 등록된 자료가 하나라도 있는지 여부 [Required]
 * @param {function} onAddClick - '첫 자료 등록하기' 클릭 시 실행 [Required]
 *
 * Example usage:
 * <EmptyState hasMaterials={ false } onAddClick={ handleOpen } />
 */
function EmptyState({ hasMaterials, onAddClick }) {
  return (
    <Box sx={{ textAlign: 'center', py: { xs: 6, md: 10 } }}>
      <Box sx={{ fontSize: { xs: '3rem', md: '4rem' }, mb: 2 }}>
        { hasMaterials ? '🔍' : '📚' }
      </Box>
      <Typography sx={{ fontSize: { xs: '1.1rem', md: '1.25rem' }, fontWeight: 700, mb: 1 }}>
        { hasMaterials ? '조건에 맞는 자료가 없어요' : '아직 등록된 자료가 없어요' }
      </Typography>
      <Typography sx={{ color: 'text.secondary', mb: 3 }}>
        { hasMaterials
          ? '검색어나 주제, 연령 필터를 바꿔 보세요.'
          : '수업에 쓸 자료를 등록하고 주제·연령별로 모아 보세요.' }
      </Typography>
      { !hasMaterials && (
        <Button variant="contained" startIcon={ <AddIcon /> } onClick={ onAddClick } sx={{ borderRadius: 999 }}>
          첫 자료 등록하기
        </Button>
      ) }
    </Box>
  );
}

export default EmptyState;
