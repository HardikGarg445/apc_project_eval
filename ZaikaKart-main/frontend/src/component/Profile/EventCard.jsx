import { Delete } from "@mui/icons-material";
import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  IconButton,
  Typography,
} from "@mui/material";
import React from "react";
import DeleteIcon from "@mui/icons-material/Delete";

const EventCard = ({ event, onEdit, onDelete }) => {
  return (
    <div>
      <Card sx={{ width: 345 }}>
        <CardMedia
          sx={{ height: 200 }}
          image={event?.imageUrl || "https://content.api.news/v3/images/bin/a2ade46a9daca00aec4655edb1a10384"}
        />
        <CardContent>
          <Typography variant="h5">{event?.title}</Typography>
          <Typography variant="body2">{event?.description}</Typography>
          <div className="py-2 spacy-y-2">
            <p>{event?.location}</p>
            <p className="text-sm text-blue-500">{event?.startTime && new Date(event.startTime).toLocaleString()}</p>
            <p className="text-sm text-red-500">{event?.endTime && new Date(event.endTime).toLocaleString()}</p>
          </div>
        </CardContent>
        <CardActions>
          <IconButton onClick={onEdit} title="Edit">
            <span role="img" aria-label="edit">✏️</span>
          </IconButton>
          <IconButton onClick={onDelete} title="Delete">
            <DeleteIcon />
          </IconButton>
        </CardActions>
      </Card>
    </div>
  );
};

export default EventCard;
