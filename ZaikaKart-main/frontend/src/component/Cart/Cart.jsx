import React from 'react';
import { Modal, Button, Card, Divider, Box, Grid, TextField, Snackbar, Alert } from '@mui/material';
import CartItem from './CartItem';
import { useEffect, useState } from 'react';
import { getUser } from '../State/Authentication/Action';
import AddressCard from './AddressCard';

import { Formik, Form, Field } from "formik";

import {AddLocation} from "@mui/icons-material";
  // import * as Yup from "yup";

export const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  outline:"none",
  boxShadow: 24,
  p: 4,
};

const initialValues={
  streetAddress:"",
  state:"",
  pincode:'',
  city:""
}

// const validationSchema=Yup.object.shape({
//   streetAddress:Yup.string().required("Street address is required"),
//   state:Yup.string().required("State address is required"),
//   pincode:Yup.required("pincode address is required"),
//   city:Yup.string().required("city address is required")
// })

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState({ open: false, item: null });
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });
  const jwt = localStorage.getItem('jwt');

  const fetchCart = async () => {
    // You should have an API to get cart items for the user
    // For now, mock data:
    // setCartItems([{id: 1, name: 'biryani', quantity: 2, price: 200, tags: ['spicy'], imageUrl: ''}]);
    // Replace with real API call if available
  };

  useEffect(() => {
    fetchCart();
  }, []);


  const handleDelete = (item) => {
    setDeleteModal({ open: true, item });
  };

  const confirmDelete = async () => {
    try {
      // deleteCartItem API call
      await import('../config/api').then(({ deleteCartItem }) => deleteCartItem(deleteModal.item.id, jwt));
      setToast({ open: true, message: 'Item deleted from cart!', severity: 'success' });
      setDeleteModal({ open: false, item: null });
      fetchCart();
    } catch (err) {
      setToast({ open: true, message: 'Failed to delete item', severity: 'error' });
    }
  };

  const createOrderUsingSelectedAddress = () => {};
  const handleOpenAddressModal = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleSubmit = (values) => {
    console.log('form value ', values);
  };
  return (
    <>
      <main className='lg:flex justify-between'>
        <section className='lg:w-[30%] space-y-6 lg:min-h-screen pt-10'>
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} onDelete={() => handleDelete(item)} />
          ))}
      <Modal open={deleteModal.open} onClose={() => setDeleteModal({ open: false, item: null })}>
        <Box sx={{ ...style, width: 300 }}>
          <h3>Delete this item from cart?</h3>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 16 }}>
            <Button variant='contained' color='error' onClick={confirmDelete}>Delete</Button>
            <Button variant='outlined' onClick={() => setDeleteModal({ open: false, item: null })}>Cancel</Button>
          </div>
        </Box>
      </Modal>
      <Snackbar open={toast.open} autoHideDuration={3000} onClose={() => setToast({ ...toast, open: false })}>
        <Alert onClose={() => setToast({ ...toast, open: false })} severity={toast.severity} sx={{ width: '100%' }}>
          {toast.message}
        </Alert>
      </Snackbar>
          <Divider />
          <div className='billDetails px-5 text-sm'>
          <p className='font-extralight py-5'>Bill Details</p>
          <div className='space-y-3'>
            <div className='flex justify-between text-gray-400'>
              <p>Item Total</p>
              <p>₹599</p>

            </div>
             <div className='flex justify-between text-gray-400'>
              <p>Deliver Fee</p>
              <p>₹21</p>

            </div>
             <div className='flex justify-between text-gray-400'>
              <p>GST and Restaurant Charges</p>
              <p>₹33</p>

            </div>
            <Divider/>
          </div>
          <div className='flex justify-between text-gray-400'>
              <p>Total pay</p>
              <p>₹3300</p>
          </div>
        </div>
        </section>
        <Divider orientation='vertical' flexItem/>
          <section className='lg:w-[70%] flex justify-center px-5 pb-10 lg:pb-0'>
             <div>
              <h1 className='text-center font-semibold text-2xl py-10'>
                Choose Delivery Address
                </h1>
                <div className='flex gap-5 flex-wrap justify-center'>
                   {[1,1,1,1,1].map((item)=>(
                    <AddressCard handleSelectAddress={createOrderUsingSelectedAddress} item={item} showButton={true}/>
                    ))}
                    <Card className='flex gap-5 w-64 p-5'>
      <AddLocation/>
      <div className='space-y-3 text-gray-500'>
        <h1 className='font-semibold text-lg text-white'>Add New Address</h1>
            <Button variant='outlined' fullWidth onClick={handleOpenAddressModal}>Add</Button>

      </div>
    </Card>
                </div>
             </div>
          </section>
      </main>
     <Modal
       open={open}
       onClose={handleClose}
       aria-labelledby="modal-modal-title"
       aria-describedby="modal-modal-description"
     >
       <Box sx={style}>
<Formik initialValues={initialValues}
// validationSchema={validationSchema}
onSubmit={handleSubmit}
>
<Form>
  <Grid container spacing={2}>
<Grid item xs={12}>
  <Field
  as={TextField}
  name="streetAddress"
  label="Street Address"
  fullWidth
  variant="outlined"
  // error={!ErrorMessage("streetAddress")}
  // helperText={
  //   <ErrorMessage>
  //     {(msg)=><span className='text-red-600'>{msg}</span>}
  //   </ErrorMessage>
  // }
  
  />
</Grid>

<Grid item xs={12}>
  <Field
  as={TextField}
  name="state"
  label="state"
  fullWidth
  variant="outlined"
  // error={!ErrorMessage("streetAddress")}
  // helperText={
  //   <ErrorMessage>
  //     {(msg)=><span className='text-red-600'>{msg}</span>}
  //   </ErrorMessage>
  // }
  
  />
</Grid>

<Grid item xs={12}>
  <Field
  as={TextField}
  name="city"
  label="city"
  fullWidth
  variant="outlined"
  // error={!ErrorMessage("streetAddress")}
  // helperText={
  //   <ErrorMessage>
  //     {(msg)=><span className='text-red-600'>{msg}</span>}
  //   </ErrorMessage>
  // }
  
  />
</Grid>
<Grid item xs={12}>
  <Field
  as={TextField}
  name="pincode"
  label="pincode"
  fullWidth
  variant="outlined"
  // error={!ErrorMessage("streetAddress")}
  // helperText={
  //   <ErrorMessage>
  //     {(msg)=><span className='text-red-600'>{msg}</span>}
  //   </ErrorMessage>
  // }
  
  />
</Grid>
<Grid item xs={12}>
<Button fullWidth variant='contained' type='submit' color='primary'>Deliver Here</Button>
</Grid>
  </Grid>
</Form>
</Formik>
       </Box>
     </Modal>
    </>
  )
}

export default Cart
