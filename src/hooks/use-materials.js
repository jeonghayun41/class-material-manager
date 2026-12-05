import { useEffect, useState } from 'react';

import { createId, loadMaterials, saveMaterials } from '../utils/material-storage';

/**
 * 수업 자료 목록을 관리하는 커스텀 훅
 * - 추가 / 수정 / 삭제 시 브라우저에 자동 저장
 *
 * @returns {{ materials: Array, addMaterial: function, updateMaterial: function, deleteMaterial: function }}
 */
function useMaterials() {
  const [materials, setMaterials] = useState(loadMaterials);

  useEffect(() => {
    saveMaterials(materials);
  }, [materials]);

  const addMaterial = (material) => {
    const newMaterial = {
      ...material,
      id: createId(),
      createdAt: new Date().toISOString(),
    };
    setMaterials((prev) => [newMaterial, ...prev]);
  };

  const updateMaterial = (id, changes) => {
    setMaterials((prev) => prev.map((item) => (
      item.id === id ? { ...item, ...changes } : item
    )));
  };

  const deleteMaterial = (id) => {
    setMaterials((prev) => prev.filter((item) => item.id !== id));
  };

  return { materials, addMaterial, updateMaterial, deleteMaterial };
}

export default useMaterials;
