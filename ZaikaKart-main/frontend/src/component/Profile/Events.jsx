
import React, { useEffect, useState } from 'react';
import EventCard from './EventCard';
import { getAllEvents, createEvent, updateEvent, deleteEvent } from '../config/api';
import { Modal, Box, Snackbar, Alert, TextField, Button, Fab, Typography, Grid, Paper } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

const initialForm = {
  title: '',
  description: '',
  location: '',
  startTime: '',
  endTime: '',
  imageUrl: ''
};


const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 420,
  bgcolor: 'background.paper',
  boxShadow: 24,
  borderRadius: 2,
  p: 4,
};

const Events = () => {
  const jwt = localStorage.getItem('jwt');
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await getAllEvents(jwt);
      setEvents(res.data);
    } catch (err) {
      setError('Failed to fetch events');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const submitForm = {
        ...form,
        startTime: form.startTime ? form.startTime : '',
        endTime: form.endTime ? form.endTime : ''
      };
      if (editingId) {
        await updateEvent(editingId, submitForm, jwt);
        setToast({ open: true, message: 'Event updated!', severity: 'success' });
      } else {
        await createEvent(submitForm, jwt);
        setToast({ open: true, message: 'Event created!', severity: 'success' });
      }
      setForm(initialForm);
      setEditingId(null);
      setModalOpen(false);
      fetchEvents();
    } catch (err) {
      setError('Failed to save event');
      setToast({ open: true, message: 'Failed to save event', severity: 'error' });
    }
  };

  const handleEdit = (event) => {
    setForm({
      title: event.title || '',
      description: event.description || '',
      location: event.location || '',
      startTime: event.startTime ? event.startTime.substring(0, 16) : '',
      endTime: event.endTime ? event.endTime.substring(0, 16) : '',
      imageUrl: event.imageUrl || ''
    });
    setEditingId(event.id);
    setModalOpen(true);
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await deleteEvent(id, jwt);
      setToast({ open: true, message: 'Event deleted!', severity: 'success' });
      fetchEvents();
    } catch (err) {
      setError('Failed to delete event');
      setToast({ open: true, message: 'Failed to delete event', severity: 'error' });
    }
  };

  const handleOpenModal = () => {
    setForm(initialForm);
    setEditingId(null);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm(initialForm);
  };

  return (
    <div className='mt-5 px-2 flex flex-col gap-5' style={{ position: 'relative', minHeight: 600 }}>
      <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>Events</Typography>
      <Fab color="primary" aria-label="add" onClick={handleOpenModal} sx={{ position: 'fixed', bottom: 32, right: 32, zIndex: 1000 }}>
        <AddIcon />
      </Fab>
      {error && <Alert severity="error">{error}</Alert>}
      <Modal open={modalOpen} onClose={handleCloseModal}>
        <Box sx={modalStyle}>
          <Typography variant="h6" sx={{ mb: 2 }}>{editingId ? 'Edit Event' : 'Add Event'}</Typography>
          <form onSubmit={handleSubmit} style={{ marginBottom: 8 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField name='title' label='Title' value={form.title} onChange={handleChange} required fullWidth />
              </Grid>
              <Grid item xs={12}>
                <TextField name='description' label='Description' value={form.description} onChange={handleChange} required fullWidth multiline rows={2} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField name='location' label='Location' value={form.location} onChange={handleChange} fullWidth />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField name='imageUrl' label='Image URL' value={form.imageUrl} onChange={handleChange} fullWidth />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField name='startTime' label='Start Time' type='datetime-local' value={form.startTime} onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField name='endTime' label='End Time' type='datetime-local' value={form.endTime} onChange={handleChange} fullWidth InputLabelProps={{ shrink: true }} />
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                <Button type='submit' variant='contained'>{editingId ? 'Update' : 'Create'}</Button>
                <Button type='button' variant='outlined' onClick={handleCloseModal}>Cancel</Button>
              </Grid>
            </Grid>
          </form>
        </Box>
      </Modal>
      <Snackbar open={toast.open} autoHideDuration={3000} onClose={() => setToast({ ...toast, open: false })}>
        <Alert onClose={() => setToast({ ...toast, open: false })} severity={toast.severity} sx={{ width: '100%' }}>
          {toast.message}
        </Alert>
      </Snackbar>
      {loading ? (
        <Typography>Loading...</Typography>
      ) : (
        <Grid container spacing={3}>
          {events.map((event) => (
            <Grid item xs={12} sm={6} md={4} key={event.id}>
              <Paper elevation={3} sx={{ p: 1, borderRadius: 2 }}>
                <EventCard
                  event={event}
                  onEdit={() => handleEdit(event)}
                  onDelete={() => handleDelete(event.id)}
                />
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </div>
  );
};

export default Events;
