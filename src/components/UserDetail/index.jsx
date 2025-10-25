import React from "react";
import { Typography, Card, CardContent, Button } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import models from "../../modelData/models";
import "./styles.css";

/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
  // Lấy userId từ URL
  const { userId } = useParams();

  // Lấy thông tin user tương ứng từ model
  const user = models.userModel(userId);

  if (!user) {
    return <Typography>User not found</Typography>;
  }

  return (
    <Card sx={{ margin: "20px", padding: "10px" }}>
      <CardContent>
        <Typography variant="h5">
          {user.first_name} {user.last_name}
        </Typography>
        <Typography variant="body1">Occupation: {user.occupation}</Typography>
        <Typography variant="body1">Location: {user.location}</Typography>
        <Typography variant="body2" sx={{ marginTop: "10px" }}>
          Description: {user.description}
        </Typography>

        <Button
          component={Link}
          to={`/photos/${user._id}`}
          variant="contained"
          color="primary"
          sx={{ marginTop: "15px" }}
        >
          View Photos
        </Button>
      </CardContent>
    </Card>
  );
}

export default UserDetail;
