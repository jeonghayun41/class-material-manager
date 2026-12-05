const STORAGE_KEY = 'class-material-manager:materials';

/**
 * 브라우저(localStorage)에 저장된 자료 목록을 불러온다.
 * @returns {Array} 자료 목록 (없거나 오류 시 빈 배열)
 */
export function loadMaterials() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

/**
 * 자료 목록을 브라우저(localStorage)에 저장한다.
 * @param {Array} materials - 저장할 자료 목록
 */
export function saveMaterials(materials) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(materials));
}

/**
 * 고유 ID를 생성한다.
 * @returns {string} 고유 ID
 */
export function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
