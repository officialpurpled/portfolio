import { Box, Flex, Spacer, Text } from "@chakra-ui/react";
import { LayoutDashboard, UserCog2, ListPlusIcon, LogOut } from "lucide-react";

function SideBar() {

  return (
    <Box as='nav'>
      <Flex>
        <Box>
          <LayoutDashboard />
          <Text>Dashboard</Text>
        </Box>
        <Box>
          <ListPlusIcon />
          <Text>Projects</Text>
        </Box>
        <Box>
          <UserCog2 />
          <Text>Profile</Text>
        </Box>
        <Box>
          <UserCog2 />
          <Text>View Portfolio</Text>
        </Box>
        <Spacer></Spacer>

        {/* bottom */}
        <Box>
          <LogOut />
          <Text>Logout</Text>
        </Box>
      </Flex>
    </Box>
  )
}

export default SideBar