import { Loader as MantineLoader, Center } from "@mantine/core";

function Loader() {
  return (
    <Center style={{ height: "100vh" }}>
      <MantineLoader />
    </Center>
  );
}

export default Loader;
