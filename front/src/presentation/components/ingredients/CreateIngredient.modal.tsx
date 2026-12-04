import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { CreateIngredientFormComponent } from '../recipe/createIngredient/CreateIngredient';
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material';

type ModalProp = {
    show: boolean,
    setShow: (val: boolean)=>void;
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

export default function BasicModal({show, setShow}: ModalProp) {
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
          {"Create a new ingredient"}
        </DialogTitle>
        <DialogContent>
          <CreateIngredientFormComponent/>
        </DialogContent>
        {/* <DialogActions>
          <Button onClick={handleClose} autoFocus>
            Disagree
          </Button>
          <Button onClick={handleClose}>Agree</Button>
        </DialogActions> */}
      </Dialog>
  );
}