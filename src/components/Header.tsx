import { StyleSheet, View } from 'react-native';
import React from 'react';
import { ICONS } from '../theme/icons';
import { AppTextStyle, Typography } from './Typography';
import { User } from '../data';
import { COLORS } from '../theme/colors';

type Props = {
  user: User;
};

export const Header = ({ user }: Props) => {
  return (
    <View style={styles.container}>
      <View style={[styles.icon, styles.iconMediumMarginRight]}>
        <ICONS.Person />
      </View>
      <View style={[styles.text, styles.fill]}>
        <Typography textstyle={AppTextStyle.bodySmall} color={COLORS.White80}>
          {'Welcome back,'}
        </Typography>
        <Typography textstyle={AppTextStyle.heading8}>
          {`${user.firstName} ${user.lastName}`}
        </Typography>
      </View>
      <View style={[styles.icon, styles.iconSmallMarginRight]}>
        <ICONS.Search />
      </View>
      <View style={[styles.icon]}>
        <View style={styles.pointer} />
        <ICONS.Notification />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fill: {
    flex: 1,
  },
  iconSmallMarginRight: {
    marginRight: 8,
  },
  iconMediumMarginRight: {
    marginRight: 16,
  },
  icon: {
    padding: 12,
    backgroundColor: COLORS.White10,
    borderWidth: 2,
    borderRadius: 24,
    borderColor: COLORS.White30,
  },
  text: {
    flexDirection: 'column',
  },
  pointer: {
    position: 'absolute',
    width: 6,
    height: 6,
    backgroundColor: COLORS.Orange400,
    borderWidth: 1,
    borderRadius: 3,
    borderColor: COLORS.White,
    right: 8,
  }
});
