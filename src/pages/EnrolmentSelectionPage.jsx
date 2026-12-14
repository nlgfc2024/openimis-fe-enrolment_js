import React from 'react';
import { Box, Grid } from '@material-ui/core';
import { Helmet, SearcherPane, useTranslations } from '@openimis/fe-core';
import { useSelector } from 'react-redux';
import GroupEnrolmentMenu from '../components/GroupEnrolmentMenu';
import IndividualEnrolmentMenu from '../components/IndividualEnrolmentMenu';
import { RIGHT_GROUP_CREATE, RIGHT_INDIVIDUAL_CREATE } from '../constants';

export default function EnrolmentSelectionPage() {
  const rights = useSelector((state) => state.core?.user?.i_user?.rights);
  const { formatMessage } = useTranslations('enrolment');

  return (
    <Box p={2}>
      <Helmet title={formatMessage('menu.title')} />
      <SearcherPane
        module="enrolment"
        title="menu.title"
        filterPane={(
          <>
            {rights?.includes(RIGHT_INDIVIDUAL_CREATE) && (
              <Grid item xs={12} sm="auto">
                <IndividualEnrolmentMenu label="menu.individuals" />
              </Grid>
            )}
            {rights?.includes(RIGHT_GROUP_CREATE) && (
              <Grid item xs={12} sm="auto">
                <GroupEnrolmentMenu label="menu.groups" />
              </Grid>
            )}
          </>
        )}
      />
    </Box>
  );
}
