import { Box, Center } from "@chakra-ui/react";
import { Text } from "@chakra-ui/react";
import { Input, Field } from "@chakra-ui/react";
import { Heading } from "@chakra-ui/react";
import { Button } from "@chakra-ui/react";
import { Container } from "@chakra-ui/react";
import { Flex } from "@chakra-ui/react";
import { NavLink } from "react-router";

export default function IssueCnoacPage() {
  return (
    <>
      <Container backgroundColor="gray.800" py="4">
        <nav>
          <Flex justify="space-between" gap="4">
            <div>
              <Text color="teal.border" fontWeight="bold" textStyle="md">
                Legal Unit
              </Text>
            </div>

            <Flex gap="4">
              <NavLink to="/">Home</NavLink>

              <div>About</div>

              <div>Services</div>
            </Flex>
          </Flex>
        </nav>
      </Container>

      <Center backgroundColor="purple.900" height="100vh">
        <Box>
          <Heading size="5xl">
            Issuance of Certificate of Non-Pending Administrative Case (CNOAC)
          </Heading>

          <Box py="12">
            <Field.Root required>
              <Field.Label>
                <Text fontWeight="bold">Employee Code</Text>
                <Field.RequiredIndicator />
              </Field.Label>

              <Input
                backgroundColor="purple.100"
                placeholder="Enter your Employee Code"
                size="lg"
              />

              <Field.HelperText>
                Note: You can see you employee code in your payslip.
              </Field.HelperText>

              <Box pt="4">
                <Button backgroundColor="teal.500">Submit</Button>
              </Box>
            </Field.Root>
          </Box>
        </Box>
      </Center>
    </>
  );
}
