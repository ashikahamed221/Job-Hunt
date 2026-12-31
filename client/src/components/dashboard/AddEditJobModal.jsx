import { useState } from 'react';
import {
  Button,
  Group,
  Modal,
  ScrollArea,
  Select,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
  Textarea,
} from '@mantine/core';
import { DateInput } from '@mantine/dates';
import { BriefcaseBusiness, Building2, MapPin } from 'lucide-react';
import { toDateInputValue, toStoredDate } from '../../utils/applicationDates.js';

const applicationStatuses = [
  'Saved',
  'Applied',
  'Interviewing',
  'Rejected',
];

function createFormValues(application) {
  return {
    company: application?.company || '',
    role: application?.role || '',
    location: application?.location || '',
    skillsRequired: application?.skillsRequired || '',
    experience: application?.experience || '',
    batch: application?.batch || '',
    ctc: application?.ctc || '',
    applicationLink: application?.applicationLink || '',
    jobDescription: application?.jobDescription || '',
    appliedDate: toDateInputValue(application?.appliedDate),
    deadline: toDateInputValue(application?.deadline),
    status: application?.status || 'Saved',
  };
}

function validateJob(values) {
  const errors = {};

  if (!values.company.trim()) errors.company = 'Enter the company name.';
  if (!values.role.trim()) errors.role = 'Enter the job role.';
  if (!values.location.trim()) errors.location = 'Enter the job location.';
  if (!values.experience.trim()) errors.experience = 'Enter the required experience.';

  if (values.applicationLink.trim()) {
    try {
      const link = new URL(values.applicationLink);
      if (!['http:', 'https:'].includes(link.protocol)) {
        errors.applicationLink = 'Use a valid http or https link.';
      }
    } catch {
      errors.applicationLink = 'Enter a valid application link.';
    }
  }

  const appliedDate = values.appliedDate ? new Date(values.appliedDate) : null;
  const deadlineDate = values.deadline ? new Date(values.deadline) : null;
  if (values.appliedDate && (!appliedDate || Number.isNaN(appliedDate.getTime()))) {
    errors.appliedDate = 'Choose a valid applied date.';
  }
  if (!values.status) errors.status = 'Choose an application status.';
  if (
    values.deadline
    && values.appliedDate
    && deadlineDate
    && appliedDate
    && !Number.isNaN(deadlineDate.getTime())
    && !Number.isNaN(appliedDate.getTime())
    && deadlineDate.getTime() < appliedDate.getTime()
  ) {
    errors.deadline = 'Deadline must be on or after the applied date.';
  }

  return errors;
}

function AddEditJobModal({ opened, application, onClose, onSave, loading = false, submitError = '' }) {
  const [values, setValues] = useState(() => createFormValues(application));
  const [errors, setErrors] = useState({});

  function updateField(field, value) {
    setValues((currentValues) => ({ ...currentValues, [field]: value }));
    setErrors((currentErrors) => ({
      ...currentErrors,
      [field]: undefined,
      ...(field === 'appliedDate' ? { deadline: undefined } : {}),
    }));
  }

  function handleInputChange(event) {
    updateField(event.currentTarget.name, event.currentTarget.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateJob(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    onSave({
      ...values,
      appliedDate: toStoredDate(values.appliedDate),
      deadline: toStoredDate(values.deadline),
    });
  }

  return (
    <Modal.Root
      opened={opened}
      onClose={onClose}
      centered
      size="lg"
      radius="md"
      lockScroll
    >
      <Modal.Overlay />
      <Modal.Content className="dashboard-job-modal">
        <Modal.Header className="dashboard-job-modal-header">
          <Modal.Title>{application ? 'Edit application' : 'Add job application'}</Modal.Title>
          <Modal.CloseButton aria-label="Close application form" />
        </Modal.Header>
        <Modal.Body className="dashboard-job-modal-body">
          <form className="dashboard-job-form" onSubmit={handleSubmit} noValidate>
            <ScrollArea.Autosize
              className="dashboard-job-form-scroll"
              mah="calc(100dvh - 200px)"
              type="auto"
              scrollbarSize={8}
            >
              <Stack gap="md" pr="xs">
                {submitError && <Text c="red" size="sm" role="alert">{submitError}</Text>}
                <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
            <TextInput
              name="company"
              label="Company Name"
              placeholder="e.g. Meridian Labs"
              leftSection={<Building2 size={16} />}
              leftSectionPointerEvents="none"
              value={values.company}
              onChange={handleInputChange}
              error={errors.company}
              required
            />
            <TextInput
              name="role"
              label="Job Role"
              placeholder="e.g. Frontend Developer"
              leftSection={<BriefcaseBusiness size={16} />}
              leftSectionPointerEvents="none"
              value={values.role}
              onChange={handleInputChange}
              error={errors.role}
              required
            />
            <TextInput
              name="location"
              label="Location"
              placeholder="City, state or Remote"
              leftSection={<MapPin size={16} />}
              leftSectionPointerEvents="none"
              value={values.location}
              onChange={handleInputChange}
              error={errors.location}
              required
            />
            <Textarea
              name="skillsRequired"
              label="Skills Required"
              placeholder="Paste skills one per line, or separate them with commas"
              minRows={2}
              autosize
              value={values.skillsRequired}
              onChange={handleInputChange}
            />
            <TextInput
              name="experience"
              label="Experience"
              placeholder="e.g. 0–2 years"
              value={values.experience}
              onChange={handleInputChange}
              error={errors.experience}
              required
            />
            <TextInput
              name="batch"
              label="Batch"
              placeholder="e.g. 2027"
              value={values.batch}
              onChange={handleInputChange}
            />
            <TextInput
              name="ctc"
              label="CTC / LPA"
              placeholder="e.g. $85,000/year"
              value={values.ctc}
              onChange={handleInputChange}
            />
            <TextInput
              name="applicationLink"
              label="Application Link"
              placeholder="https://company.com/jobs/role"
              type="url"
              value={values.applicationLink}
              onChange={handleInputChange}
              error={errors.applicationLink}
            />
            <DateInput
              label="Applied Date"
              placeholder="Select applied date (optional)"
              value={values.appliedDate}
              onChange={(value) => updateField('appliedDate', value)}
              valueFormat="MMM D, YYYY"
              error={errors.appliedDate}
              clearable
            />
            <DateInput
              label="Application Deadline"
              placeholder="Select deadline (optional)"
              value={values.deadline}
              onChange={(value) => updateField('deadline', value)}
              valueFormat="MMM D, YYYY"
              error={errors.deadline}
              clearable
            />
            <Select
              label="Status"
              placeholder="Choose status"
              data={applicationStatuses}
              value={values.status}
              onChange={(value) => updateField('status', value || '')}
              error={errors.status}
              required
            />
                </SimpleGrid>

                <Textarea
                  name="jobDescription"
                  label="Job Description"
                  placeholder="Add a short summary of the role"
                  minRows={3}
                  autosize
                  value={values.jobDescription}
                  onChange={handleInputChange}
                />

                <Group className="dashboard-job-form-actions" justify="flex-end" mt="xs">
                  <Button type="button" variant="default" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button type="submit" color="indigo" loading={loading} disabled={loading}>
                    {application ? 'Save Changes' : 'Save Job'}
                  </Button>
                </Group>
              </Stack>
            </ScrollArea.Autosize>
          </form>
        </Modal.Body>
      </Modal.Content>
    </Modal.Root>
  );
}

export default AddEditJobModal;
