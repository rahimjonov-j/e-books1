import React, { useState, useEffect } from "react";
import { Container, Title, Paper, Text } from "@mantine/core";
import Loader from "../components/Loader";

// Backend'dan profil ma'lumotlarini olishni imitatsiya qilamiz
const fetchProfileData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        name: "Javohir Rahimjonov",
        email: "javohir@example.com",
        joined: "2023-01-15",
      });
    }, 1000);
  });
};

function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await fetchProfileData();
      setProfile(data);
      setLoading(false);
    };
    loadData();
  }, []); // Faqat bir marta ishga tushadi

  if (loading) {
    return <Loader />;
  }

  return (
    <Container py="lg">
      <Title>Mening Profilim</Title>
      <Paper withBorder shadow="md" p="lg" mt="md">
        <Text>
          <strong>Ism:</strong> {profile.name}
        </Text>
        <Text>
          <strong>Email:</strong> {profile.email}
        </Text>
        <Text>
          <strong>Qo'shilgan sana:</strong> {profile.joined}
        </Text>
      </Paper>
    </Container>
  );
}

export default ProfilePage;
