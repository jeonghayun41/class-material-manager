import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

/**
 * MaterialCard 컴포넌트 - 수업 자료 한 개를 카드로 표시
 *
 * Props:
 * @param {object} material - 자료 정보 { title, description, category, ageGroups, supplies, link } [Required]
 * @param {function} onEdit - 수정 버튼 클릭 시 실행 (material) => void [Required]
 * @param {function} onDelete - 삭제 버튼 클릭 시 실행 (material) => void [Required]
 *
 * Example usage:
 * <MaterialCard material={ item } onEdit={ handleEdit } onDelete={ handleDelete } />
 */
function MaterialCard({ material, onEdit, onDelete }) {
  const { title, description, category, ageGroups = [], supplies, link } = material;

  return (
    <Card
      elevation={ 0 }
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        border: 1,
        borderColor: 'divider',
        transition: 'box-shadow 0.2s',
        '&:hover': { boxShadow: 3 },
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1.5 }}>
          <Chip label={ category } size="small" color="primary" />
          { ageGroups.map((age) => (
            <Chip key={ age } label={ age } size="small" variant="outlined" color="secondary" />
          )) }
        </Box>
        <Typography variant="h6" component="h2" sx={{ fontWeight: 700, lineHeight: 1.4, mb: 1 }}>
          { title }
        </Typography>
        { description && (
          <Typography
            variant="body2"
            sx={{ color: 'text.secondary', lineHeight: 1.6, whiteSpace: 'pre-line' }}
          >
            { description }
          </Typography>
        ) }
        { supplies && (
          <Box sx={{ mt: 1.5, p: 1.5, borderRadius: 2, bgcolor: 'background.default', fontSize: '0.875rem', lineHeight: 1.6 }}>
            <Box component="span" sx={{ fontWeight: 700 }}>준비물 · </Box>
            { supplies }
          </Box>
        ) }
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2, justifyContent: 'space-between' }}>
        { link ? (
          <Button
            size="small"
            endIcon={ <OpenInNewIcon /> }
            href={ link }
            target="_blank"
            rel="noopener noreferrer"
          >
            자료 열기
          </Button>
        ) : <Box /> }
        <Box>
          <Tooltip title="수정">
            <IconButton aria-label="수정" onClick={ () => onEdit(material) }>
              <EditOutlinedIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="삭제">
            <IconButton aria-label="삭제" onClick={ () => onDelete(material) }>
              <DeleteOutlinedIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </CardActions>
    </Card>
  );
}

export default MaterialCard;
