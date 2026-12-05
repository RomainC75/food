import * as React from 'react';
import { Dialog, DialogContent, DialogTitle } from '@mui/material';

type ModalProp = {
    show: boolean,
    setShow: (val: boolean)=>void;
    children: React.ReactNode;
    title: string;
}

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #234',
  borderRadius: "2rem",
  boxShadow: 24,
  p: 4,
};

export function BasicModal({show, setShow, title, children}: ModalProp) {
  const handleClose = () => setShow(false);

  return (
    <Dialog
        open={show}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          {title}
        </DialogTitle>
        <DialogContent>
          {children}
          {/* <CreateIngredientFormComponent/> */}
        </DialogContent>
      </Dialog>
  );
}