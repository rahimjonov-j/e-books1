import React from "react";
import { Card, Image, Text, Group, Badge } from "@mantine/core";

// `book` prop o'zgarmaguncha bu komponent qayta render bo'lmaydi
function BookItem({ book }) {
  // Konsolga chiqarib, qachon render bo'layotganini tekshirish mumkin
  console.log(`Render: ${book.title}`);

  return (
    <Card shadow="sm" p="lg" radius="md" withBorder>
      <Card.Section>
        {/* Bu yerga kitob rasmi uchun Image komponenti qo'yish mumkin */}
        <Image
          src={`https://via.placeholder.com/400x500.png?text=${book.title.replace(" ", "+")}`}
          height={200}
          alt={book.title}
        />
      </Card.Section>

      <Group position="apart" mt="md" mb="xs">
        <Text weight={500}>{book.title}</Text>
        <Badge color="pink" variant="light">
          Yangi
        </Badge>
      </Group>

      <Text size="sm" color="dimmed">
        {book.author}
      </Text>

      <Text weight={700} mt="md">
        {book.price}
      </Text>
    </Card>
  );
}

// Komponentni React.memo bilan o'rab, keraksiz renderlarning oldini olamiz.
export default React.memo(BookItem);
