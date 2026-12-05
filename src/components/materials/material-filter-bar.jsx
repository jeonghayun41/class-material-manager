import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';

import { AGE_GROUPS, CATEGORIES } from '../../utils/material-options';

/**
 * MaterialFilterBar 컴포넌트 - 검색어 / 주제 / 연령 필터
 *
 * Props:
 * @param {string} keyword - 검색어 [Required]
 * @param {string} category - 선택된 주제 ('' 이면 전체) [Required]
 * @param {string} ageGroup - 선택된 연령 ('' 이면 전체) [Required]
 * @param {function} onKeywordChange - 검색어 변경 시 실행 (value) => void [Required]
 * @param {function} onCategoryChange - 주제 변경 시 실행 (value) => void [Required]
 * @param {function} onAgeGroupChange - 연령 변경 시 실행 (value) => void [Required]
 *
 * Example usage:
 * <MaterialFilterBar keyword={ keyword } category={ category } ageGroup={ ageGroup }
 *   onKeywordChange={ setKeyword } onCategoryChange={ setCategory } onAgeGroupChange={ setAgeGroup } />
 */
function MaterialFilterBar({
  keyword,
  category,
  ageGroup,
  onKeywordChange,
  onCategoryChange,
  onAgeGroupChange,
}) {
  return (
    <Paper elevation={ 0 } sx={{ p: { xs: 2, md: 3 }, mb: 3, border: 1, borderColor: 'divider' }}>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
        <TextField
          fullWidth
          placeholder="제목, 설명, 준비물로 검색"
          value={ keyword }
          onChange={ (event) => onKeywordChange(event.target.value) }
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          select
          label="주제"
          value={ category }
          onChange={ (event) => onCategoryChange(event.target.value) }
          sx={{ minWidth: { sm: 180 } }}
        >
          <MenuItem value="">전체 주제</MenuItem>
          { CATEGORIES.map((item) => (
            <MenuItem key={ item } value={ item }>{ item }</MenuItem>
          )) }
        </TextField>
      </Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
        <Chip
          label="전체 연령"
          color={ ageGroup === '' ? 'secondary' : 'default' }
          variant={ ageGroup === '' ? 'filled' : 'outlined' }
          onClick={ () => onAgeGroupChange('') }
        />
        { AGE_GROUPS.map((item) => (
          <Chip
            key={ item }
            label={ item }
            color={ ageGroup === item ? 'secondary' : 'default' }
            variant={ ageGroup === item ? 'filled' : 'outlined' }
            onClick={ () => onAgeGroupChange(item) }
          />
        )) }
      </Box>
    </Paper>
  );
}

export default MaterialFilterBar;
