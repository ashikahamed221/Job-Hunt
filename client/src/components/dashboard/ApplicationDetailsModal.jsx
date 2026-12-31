import { Anchor, Badge, Grid, List, Modal, Stack, Text } from '@mantine/core';
import { formatApplicationDate } from '../../utils/applicationDates.js';

const statusColors = {
  Applied: 'blue',
  Interviewing: 'violet',
  Rejected: 'red',
  Saved: 'indigo',
};

function DetailItem({ label, children, span = 6 }) {
  return (
    <Grid.Col span={{ base: 12, sm: span }}>
      <Stack gap={3}>
        <Text size="xs" c="dimmed" fw={600} tt="uppercase">{label}</Text>
        <Text size="sm">{children || '—'}</Text>
      </Stack>
    </Grid.Col>
  );
}

function getBulletItems(value) {
  const values = Array.isArray(value) ? value : String(value || '').split(/\r?\n|•|·|;/);
  return values
    .map((item) => String(item).replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim())
    .filter(Boolean);
}

function BulletDetail({ label, value, span = 6 }) {
  const items = getBulletItems(value);
  return (
    <Grid.Col span={{ base: 12, sm: span }}>
      <Stack gap={3}>
        <Text size="xs" c="dimmed" fw={600} tt="uppercase">{label}</Text>
        {items.length ? (
          <List size="sm" spacing={4} withPadding>
            {items.map((item, index) => <List.Item key={`${index}-${item}`}>{item}</List.Item>)}
          </List>
        ) : <Text size="sm">—</Text>}
      </Stack>
    </Grid.Col>
  );
}

function ApplicationDetailsModal({ application, opened, onClose, loading = false, error = '' }) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Application details"
      centered
      size="lg"
      radius="md"
      scrollAreaComponent="div"
    >
      {loading ? <Text c="dimmed" py="md">Loading application details…</Text> : error ? (
        <Text c="red" py="md">{error}</Text>
      ) : application && (
        <Stack gap="lg">
          <Stack gap={4}>
            <Text size="xl" fw={650}>{application.company}</Text>
            <Text c="dimmed">{application.role}</Text>
            <Badge
              color={statusColors[application.status] || 'gray'}
              variant="light"
              w="fit-content"
            >
              {application.status}
            </Badge>
          </Stack>

          <Grid gutter="lg">
            <BulletDetail label="Skills Required" value={application.skillsRequired} />
            <DetailItem label="Experience">{application.experience}</DetailItem>
            <DetailItem label="Batch">{application.batch}</DetailItem>
            <DetailItem label="CTC / LPA">{application.ctc}</DetailItem>
            <DetailItem label="Location">{application.location}</DetailItem>
            <DetailItem label="Applied Date">{formatApplicationDate(application.appliedDate)}</DetailItem>
            <DetailItem label="Application Deadline">{formatApplicationDate(application.deadline)}</DetailItem>
            <DetailItem label="Application Link" span={12}>
              {application.applicationLink ? (
                <Anchor href={application.applicationLink} target="_blank" rel="noreferrer" size="sm">
                  {application.applicationLink}
                </Anchor>
              ) : '—'}
            </DetailItem>
            <BulletDetail label="Job Description" value={application.jobDescription} span={12} />
          </Grid>
        </Stack>
      )}
    </Modal>
  );
}

export default ApplicationDetailsModal;
