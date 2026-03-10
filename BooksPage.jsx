import React, { useState, useEffect } from "react";
import { Container, Title, SimpleGrid, Text } from "@mantine/core";
import BookItem from "../components/BookItem";
import Loader from "../components/Loader";

// Backend'dan kitoblar ro'yxatini olishni imitatsiya qilamiz
const fetchBooksFromAPI = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: "Ufq", author: "Said Ahmad", price: "55 000 so'm" },
        {
          id: 2,
          title: "O'tkan kunlar",
          author: "Abdulla Qodiriy",
          price: "60 000 so'm",
        },
        {
          id: 3,
          title: "Shaytanat",
          author: "Tohir Malik",
          price: "120 000 so'm",
        },
        {
          id: 4,
          title: "Yulduzli tunlar",
          author: "Pirimqul Qodirov",
          price: "58 000 so'm",
        },
        {
          id: 5,
          title: "Kecha va Kunduz",
          author: "Cho'lpon",
          price: "50 000 so'm",
        },
      ]);
    }, 1500); // 1.5 soniya kutish
  });
};

function BooksPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Bu effekt faqat "BooksPage" ochilganda ishga tushadi
    const loadBooks = async () => {
      try {
        setLoading(true);
        const data = await fetchBooksFromAPI();
        setBooks(data);
      } catch (err) {
        setError("Kitoblarni yuklashda xatolik yuz berdi.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadBooks();
  }, []); // `[]` - bo'sh massiv effekt faqat bir marta ishlashini ta'minlaydi

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <Container>
        <Text color="red">{error}</Text>
      </Container>
    );
  }

  return (
    <Container py="lg">
      <Title order={2} mb="lg">
        Barcha kitoblar
      </Title>
      <SimpleGrid
        cols={3}
        spacing="lg"
        breakpoints={[{ maxWidth: "sm", cols: 1 }]}
      >
        {books.map((book) => (
          <BookItem key={book.id} book={book} />
        ))}
      </SimpleGrid>
    </Container>
  );
}

export default BooksPage;
