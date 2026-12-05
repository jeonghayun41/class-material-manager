import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

import { AGE_GROUPS, CATEGORIES } from '../../utils/material-options';

const EMPTY_FORM = {
  title: '',
  description: '',
  category: CATEGORIES[0],
  ageGroups: [],
  supplies: '',
  link: '',
};

/**
 * MaterialFormDialog 컴포넌트 - 자료 등록 / 수정 팝업
 * 부모에서 key 를 바꿔 렌더링하면 폼이 초기값으로 새로 채워집니다.
 *
 * Props:
 * @param {boolean} isOpen - 팝업 열림 여부 [Required]
 * @param {object} initialMaterial - 수정할 자료 (없으면 새 자료 등록) [Optional, 기본값: null]
 * @param {function} onClose - 닫기 시 실행 [Required]
 * @param {function} onSubmit - 저장 시 실행 (formValues) => void [Required]
 *
 * Example usage:
 * <MaterialFormDialog isOpen={ open } initialMaterial={ editing } onClose={ close } onSubmit={ save } />
 */
function MaterialFormDialog({ isOpen, initialMaterial = null, onClose, onSubmit }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [form, setForm] = useState(() => (
    initialMaterial ? { ...EMPTY_FORM, ...initialMaterial } : EMPTY_FORM
  ));
  const [hasTriedSubmit, setHasTriedSubmit] = useState(false);

  const isEditMode = Boolean(initialMaterial);
  const isTitleEmpty = form.title.trim() === '';

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleToggleAge = (age) => {
    setForm((prev) => ({
      ...prev,
      ageGroups: prev.ageGroups.includes(age)
        ? prev.ageGroups.filter((item) => item !== age)
        : AGE_GROUPS.filter((item) => item === age || prev.ageGroups.includes(item)),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setHasTriedSubmit(true);
    if (isTitleEmpty) {
      return;
    }
    onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      ageGroups: form.ageGroups,
      supplies: form.supplies.trim(),
      link: form.link.trim(),
    });
  };

  return (
    <Dialog
      open={ isOpen }
      onClose={ onClose }
      fullWidth
      maxWidth="sm"
      fullScreen={ isMobile }
      slotProps={{ paper: { component: 'form', onSubmit: handleSubmit } }}
    >
      <DialogTitle sx={{ fontWeight: 700 }}>
        { isEditMode ? '자료 수정' : '새 자료 등록' }
      </DialogTitle>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: '8px !important' }}>
        <TextField
          label="자료 제목"
          placeholder="예: 가을 낙엽 콜라주"
          value={ form.title }
          onChange={ handleChange('title') }
          error={ hasTriedSubmit && isTitleEmpty }
          helperText={ hasTriedSubmit && isTitleEmpty ? '제목을 입력해 주세요.' : ' ' }
          required
          autoFocus
          fullWidth
        />
        <TextField
          select
          label="주제"
          value={ form.category }
          onChange={ handleChange('category') }
          fullWidth
        >
          { CATEGORIES.map((item) => (
            <MenuItem key={ item } value={ item }>{ item }</MenuItem>
          )) }
        </TextField>
        <Box>
          <Box sx={{ fontSize: '0.875rem', color: 'text.secondary', mb: 1 }}>
            대상 연령 (여러 개 선택 가능)
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            { AGE_GROUPS.map((age) => {
              const isSelected = form.ageGroups.includes(age);
              return (
                <Chip
                  key={ age }
                  label={ age }
                  color={ isSelected ? 'secondary' : 'default' }
                  variant={ isSelected ? 'filled' : 'outlined' }
                  onClick={ () => handleToggleAge(age) }
                />
              );
            }) }
          </Box>
        </Box>
        <TextField
          label="활동 설명"
          placeholder="활동 방법, 진행 순서, 유의할 점 등을 적어 주세요."
          value={ form.description }
          onChange={ handleChange('description') }
          multiline
          minRows={ 3 }
          fullWidth
        />
        <TextField
          label="준비물"
          placeholder="예: 낙엽, 도화지, 풀, 크레파스"
          value={ form.supplies }
          onChange={ handleChange('supplies') }
          fullWidth
        />
        <TextField
          label="자료 링크"
          placeholder="https:// (유튜브, 구글 드라이브, 블로그 등)"
          value={ form.link }
          onChange={ handleChange('link') }
          type="url"
          fullWidth
        />
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={ onClose } color="inherit">취소</Button>
        <Button type="submit" variant="contained">
          { isEditMode ? '수정 완료' : '등록하기' }
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default MaterialFormDialog;
