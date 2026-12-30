import { Anchor, Text } from '@mantine/core';
import { Link } from 'react-router-dom';

function SiteBrand({ color = 'indigo.7' }) {
  return (
    <Anchor component={Link} to="/dashboard" underline="never" c={color}>
      <Text fw={700} size="lg">Campus Connect</Text>
    </Anchor>
  );
}

export default SiteBrand;
