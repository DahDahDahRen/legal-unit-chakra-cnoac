import { Button, VStack } from "@chakra-ui/react";
import { Box } from "@chakra-ui/react";
import { Text } from "@chakra-ui/react";
import { Heading } from "@chakra-ui/react";
import { Flex } from "@chakra-ui/react";
import { Container } from "@chakra-ui/react";
import { Center } from "@chakra-ui/react";
import { NavLink } from "react-router";

export default function Home() {
  return (
    <>
      {/* Main Page */}
      <Container backgroundColor="gray.800" py="4">
        <nav>
          <Flex justify="space-between" gap="4">
            <div>
              <Text color="teal.border" fontWeight="bold" textStyle="md">
                Legal Unit
              </Text>
            </div>

            <Flex gap="4">
              <div>Home</div>

              <div>About</div>

              <div>Services</div>
            </Flex>
          </Flex>
        </nav>
      </Container>

      <Center height="72" backgroundColor="teal.muted">
        <header>
          <Heading
            textStyle="5xl"
            lineHeight="1.2"
            fontWeight="medium"
            letterSpacing="-0.1em"
          >
            Legal Service Unit
          </Heading>

          <Text textStyle="md">
            This is the official page of SDO Tacloban Legal Service Unit!
          </Text>
        </header>
      </Center>

      <Container py="10">
        <Box mb="4">
          <Text textStyle="md" textAlign="center">
            Online Service
          </Text>
        </Box>

        <VStack align="center">
          <Flex gap="4">
            <NavLink to="/cnoac">
              <Button colorPalette="teal" size="xl">
                Issuance of CNOAC
              </Button>
            </NavLink>

            <Button colorPalette="teal" size="xl">
              Filing of Complaint
            </Button>
          </Flex>
        </VStack>
      </Container>
    </>
  );
}
