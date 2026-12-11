import React from 'react';
import { FormattedMessage } from '@openimis/fe-core';
import AssignmentInd from '@material-ui/icons/AssignmentInd';
import Person from '@material-ui/icons/Person';
import People from '@material-ui/icons/People';
import EnrollmentPage from './pages/EnrollmentPage';
import EnrollmentGroupPage from './pages/EnrollmentGroupPage';
import EnrolmentSelectionPage from './pages/EnrolmentSelectionPage';
import reducer from './reducer';
import messagesEn from './translations/en.json';
import { RIGHT_GROUP_CREATE, RIGHT_INDIVIDUAL_CREATE } from './constants';
import GroupEnrolmentMenu from './components/GroupEnrolmentMenu';
import IndividualEnrolmentMenu from './components/IndividualEnrolmentMenu';
import AdvancedCriteriaRowValue from './components/dialogs/AdvancedCriteriaRowValue';
import ProgrammeProfileSummary from './components/ProgrammeProfileSummary';

const ROUTE_INDIVIDUAL_ENROLMENT = 'enrolment/individuals';
const ROUTE_GROUP_ENROLMENT = 'enrolment/groups';

const DEFAULT_ENROLLMENT_UI = {
  show_mandatory_criteria_summary: true,
  show_advanced_operator_filters: true,
  show_enrollment_guidance: true,
  // Operator filters on these fields get a warning that the backend's own
  // verification check still applies (backend registry_*_verification_field).
  verification_filter_fields: ['validation_status'],
};

const DEFAULT_CONFIG = {
  translations: [{ key: 'en', messages: messagesEn }],
  reducers: [{ key: 'enrolment', reducer }],
  'core.Router': [
    {
      path: 'enrolment',
      component: EnrolmentSelectionPage,
      requiredRights: [RIGHT_INDIVIDUAL_CREATE, RIGHT_GROUP_CREATE],
    },
    {
      path: ROUTE_INDIVIDUAL_ENROLMENT,
      text: 'enrolment.menu.individuals',
      id: 'enrolment.individualEnrolment',
      component: EnrollmentPage,
      requiredRights: [RIGHT_INDIVIDUAL_CREATE],
      icon: 'Person',
    },
    {
      path: ROUTE_GROUP_ENROLMENT,
      text: 'enrolment.menu.groups',
      id: 'enrolment.groupEnrolment',
      component: EnrollmentGroupPage,
      requiredRights: [RIGHT_GROUP_CREATE],
      icon: 'People',
    },
    // Preserve bookmarked links while route ownership moves out of Individual.
    {
      path: 'individuals/enrollment',
      component: EnrollmentPage,
      requiredRights: [RIGHT_INDIVIDUAL_CREATE],
    },
    {
      path: 'groups/enrollment',
      component: EnrollmentGroupPage,
      requiredRights: [RIGHT_GROUP_CREATE],
    },
  ],
  'socialProtection.MainMenu': [
    {
      id: 'enrolment.menu',
      route: '/enrolment',
      filter: (rights) => rights.includes(RIGHT_INDIVIDUAL_CREATE) || rights.includes(RIGHT_GROUP_CREATE),
      text: <FormattedMessage module="enrolment" id="menu.title" />,
      icon: <AssignmentInd />,
      children: [
        {
          id: 'enrolment.individualEnrolment',
          text: <FormattedMessage module="enrolment" id="menu.individuals" />,
          icon: <Person />,
          route: `/${ROUTE_INDIVIDUAL_ENROLMENT}`,
          filter: (rights) => rights.includes(RIGHT_INDIVIDUAL_CREATE),
        },
        {
          id: 'enrolment.groupEnrolment',
          text: <FormattedMessage module="enrolment" id="menu.groups" />,
          icon: <People />,
          route: `/${ROUTE_GROUP_ENROLMENT}`,
          filter: (rights) => rights.includes(RIGHT_GROUP_CREATE),
        },
      ],
    },
  ],
  'individual.IndividualsUploadDialog': IndividualEnrolmentMenu,
  'individual.group.GroupMenu': GroupEnrolmentMenu,
  refs: [
    { key: 'enrolment.route.individual', ref: ROUTE_INDIVIDUAL_ENROLMENT },
    { key: 'enrolment.route.group', ref: ROUTE_GROUP_ENROLMENT },
    { key: 'enrolment.AdvancedCriteriaRowValue', ref: AdvancedCriteriaRowValue },
    { key: 'enrolment.ProgrammeProfileSummary', ref: ProgrammeProfileSummary },
    { key: 'individual.route.enrollment', ref: ROUTE_INDIVIDUAL_ENROLMENT },
    { key: 'individual.route.groupEnrollment', ref: ROUTE_GROUP_ENROLMENT },
  ],
};

export const EnrolmentModule = (cfg = {}) => {
  const enrollmentUi = {
    ...DEFAULT_ENROLLMENT_UI,
    ...(cfg.enrollment_ui || {}),
    enable_household_district_filter: cfg.enable_household_district_filter === true,
  };
  return {
    ...DEFAULT_CONFIG,
    ...cfg,
    refs: [
      ...DEFAULT_CONFIG.refs,
      { key: 'enrolment.enrollmentUiConfig', ref: enrollmentUi },
      // Temporary compatibility alias. Remove with the legacy routes after Individual FE #22 is deployed.
      { key: 'individual.enrollmentUiConfig', ref: enrollmentUi },
    ],
  };
};
