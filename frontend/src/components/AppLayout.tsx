import { Anchor, Button, Container, Group } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { Link, Outlet, useLocation } from 'react-router'
import LoginModal from './LoginModal.tsx'

function AppLayout() {
  const [loginOpened, { open, close }] = useDisclosure(false)
  const { pathname } = useLocation()

  return (
    <Container py="md">
      <Group component="nav" justify="space-between" mb="xl">
        <Group>
          <Anchor component={Link} to="/">
            Home
          </Anchor>
          <Anchor component={Link} to="/orders/new">
            New Order
          </Anchor>
          <Anchor component={Link} to="/orders">
            Order List
          </Anchor>
        </Group>
        {/* The login page already shows the form, so no dialog there. */}
        {pathname !== '/login' && <Button onClick={open}>Log in</Button>}
      </Group>

      <Outlet />

      <LoginModal opened={loginOpened} onClose={close} />
    </Container>
  )
}

export default AppLayout
