import { Anchor, Badge, Grid, Modal, Stack, Text } from '@mantine/core';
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
            <DetailItem label="Skills Required">{application.skillsRequired}</DetailItem>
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
            <DetailItem label="Job Description" span={12}>
              {application.jobDescription}
            </DetailItem>
          </Grid>
        </Stack>
      )}
    </Modal>
  );
}

export default ApplicationDetailsModal;
