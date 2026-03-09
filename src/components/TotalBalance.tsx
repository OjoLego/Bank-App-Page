import { StyleSheet, View } from 'react-native';
import React from 'react';
import { COLORS } from '../theme/colors';
import { AppTextStyle, Typography } from './Typography';
import { formatNumber } from '../utils/formatters';
import { Account } from '../data';
import { Spacer } from './Spacer';
import { ICONS } from '../theme/icons';

type Props = {
  account: Account;
};

export const TotalBalance = ({ account }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.textIconRow}>
        <Typography textstyle={AppTextStyle.bodySmall} color={COLORS.White80}>
          {'Total Balance'}
        </Typography>
        <ICONS.EYE_OPEN />
      </View>
      <Spacer height={12} />
      <Typography textstyle={AppTextStyle.heading3}>{`₦${formatNumber(
        account.balance,
      )}`}</Typography>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 16,
    backgroundColor: COLORS.White10,
    borderColor: COLORS.White20,
    padding: 20,
  },
  textIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
});
