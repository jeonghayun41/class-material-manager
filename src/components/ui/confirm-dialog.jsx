import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

/**
 * ConfirmDialog 컴포넌트 - 확인/취소를 묻는 팝업
 *
 * Props:
 * @param {boolean} isOpen - 팝업 열림 여부 [Required]
 * @param {string} title - 팝업 제목 [Required]
 * @param {string} message - 안내 문구 [Required]
 * @param {string} confirmLabel - 확인 버튼 문구 [Optional, 기본값: '확인']
 * @param {function} onConfirm - 확인 클릭 시 실행 [Required]
 * @param {function} onClose - 취소/닫기 시 실행 [Required]
 *
 * Example usage:
 * <ConfirmDialog isOpen={ open } title="삭제" message="삭제할까요?" onConfirm={ remove } onClose={ close } />
 */
function ConfirmDialog({ isOpen, title, message, confirmLabel = '확인', onConfirm, onClose }) {
  return (
    <Dialog open={ isOpen } onClose={ onClose } maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>{ title }</DialogTitle>
      <DialogContent>
        <DialogContentText>{ message }</DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={ onClose } color="inherit">취소</Button>
        <Button onClick={ onConfirm } variant="contained" color="error">
          { confirmLabel }
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ConfirmDialog;
