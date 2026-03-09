import { StyleSheet, View } from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS } from '../theme/colors';
import { AppTextStyle, Typography } from './Typography';
import { Account } from '../data';
import { capitalize, formatNumber } from '../utils/formatters';
import { Spacer } from './Spacer';

type Props = {
  account: Account;
  width?: number;
};

export const AccountCard = ({ account, width }: Props) => {
  return (
    <LinearGradient
      colors={['#374151', '#1F2937']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.container, width ? { width } : {}]}
    >
      <View style={styles.ellipse} />
      <View style={styles.topRow}>
        <Typography textstyle={AppTextStyle.bodySmall} color={COLORS.White80}>
          {`${capitalize(account.type)} Account`}
        </Typography>

        {account.isDefault && (
          <View style={styles.defaultContainer}>
            <Typography textstyle={AppTextStyle.bodyTiny} color={COLORS.White}>
              {'Default'}
            </Typography>
          </View>
        )}
      </View>

      <Spacer height={8} />

      <Typography textstyle={AppTextStyle.bodySmall} color={COLORS.White90}>
        {account.accountNumber}
      </Typography>

      <Spacer height={20} />

      <Typography textstyle={AppTextStyle.bodyTiny} color={COLORS.White70}>
        {'Balance'}
      </Typography>

      <Spacer height={4} />

      <Typography textstyle={AppTextStyle.heading5} color={COLORS.White}>
        {`₦${formatNumber(account.balance)}`}
      </Typography>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
    overflow: 'hidden',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  defaultContainer: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    backgroundColor: COLORS.White20,
    borderRadius: 24,
  },
  ellipse: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 80,
    backgroundColor: COLORS.White10,
    top: -48,
    right: -48,
  },
});
