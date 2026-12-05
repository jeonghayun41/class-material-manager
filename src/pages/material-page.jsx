import { useState } from 'react';
import Grid from '@mui/material/Grid';
import Snackbar from '@mui/material/Snackbar';

import AppHeader from '../components/common/app-header';
import EmptyState from '../components/materials/empty-state';
import MaterialCard from '../components/materials/material-card';
import MaterialFilterBar from '../components/materials/material-filter-bar';
import MaterialFormDialog from '../components/materials/material-form-dialog';
import ConfirmDialog from '../components/ui/confirm-dialog';
import useMaterials from '../hooks/use-materials';

/**
 * MaterialPage 컴포넌트 - 수업 자료 목록 / 검색 / 등록 / 수정 / 삭제 페이지
 *
 * Example usage:
 * <MaterialPage />
 */
function MaterialPage() {
  const { materials, addMaterial, updateMaterial, deleteMaterial } = useMaterials();
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('');
  const [ageGroup, setAgeGroup] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [editingMaterial, setEditingMaterial] = useState(null);
  const [deletingMaterial, setDeletingMaterial] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const normalizedKeyword = keyword.trim().toLowerCase();
  const filteredMaterials = materials.filter((item) => {
    const matchesKeyword = normalizedKeyword === ''
      || [item.title, item.description, item.supplies]
        .some((text) => (text || '').toLowerCase().includes(normalizedKeyword));
    const matchesCategory = category === '' || item.category === category;
    const matchesAge = ageGroup === '' || (item.ageGroups || []).includes(ageGroup);
    return matchesKeyword && matchesCategory && matchesAge;
  });

  const openForm = (material = null) => {
    setEditingMaterial(material);
    setFormKey((prev) => prev + 1);
    setIsFormOpen(true);
  };

  const handleSubmit = (values) => {
    if (editingMaterial) {
      updateMaterial(editingMaterial.id, values);
      setToastMessage('자료를 수정했어요.');
    } else {
      addMaterial(values);
      setToastMessage('새 자료를 등록했어요.');
    }
    setIsFormOpen(false);
  };

  const handleConfirmDelete = () => {
    deleteMaterial(deletingMaterial.id);
    setDeletingMaterial(null);
    setToastMessage('자료를 삭제했어요.');
  };

  return (
    <>
      <AppHeader totalCount={ materials.length } onAddClick={ () => openForm() } />
      <MaterialFilterBar
        keyword={ keyword }
        category={ category }
        ageGroup={ ageGroup }
        onKeywordChange={ setKeyword }
        onCategoryChange={ setCategory }
        onAgeGroupChange={ setAgeGroup }
      />

      { filteredMaterials.length === 0 ? (
        <EmptyState hasMaterials={ materials.length > 0 } onAddClick={ () => openForm() } />
      ) : (
        <Grid container spacing={ 2 }>
          { filteredMaterials.map((item) => (
            <Grid key={ item.id } size={{ xs: 12, sm: 6, md: 4 }}>
              <MaterialCard
                material={ item }
                onEdit={ openForm }
                onDelete={ setDeletingMaterial }
              />
            </Grid>
          )) }
        </Grid>
      ) }

      <MaterialFormDialog
        key={ formKey }
        isOpen={ isFormOpen }
        initialMaterial={ editingMaterial }
        onClose={ () => setIsFormOpen(false) }
        onSubmit={ handleSubmit }
      />
      <ConfirmDialog
        isOpen={ Boolean(deletingMaterial) }
        title="자료 삭제"
        message={ `'${deletingMaterial?.title ?? ''}' 자료를 삭제할까요? 삭제하면 되돌릴 수 없어요.` }
        confirmLabel="삭제"
        onConfirm={ handleConfirmDelete }
        onClose={ () => setDeletingMaterial(null) }
      />
      <Snackbar
        open={ toastMessage !== '' }
        autoHideDuration={ 2500 }
        onClose={ () => setToastMessage('') }
        message={ toastMessage }
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </>
  );
}

export default MaterialPage;
