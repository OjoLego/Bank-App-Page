import { StyleSheet, View } from 'react-native';
import React from 'react';
import { COLORS } from '../theme/colors';
import { ICONS } from '../theme/icons';
import { AppTextStyle, Typography } from './Typography';

type Props = {
  icon: keyof typeof ICONS;
  label: string;
  width?: number;
};

export const ActionButton = ({ icon, label, width }: Props) => {
  const IconComponent = ICONS[icon];

  return (
    <View style={[styles.container, width ? { width } : {}]}>
      <View style={styles.icon}>
        <IconComponent />
      </View>
      <Typography textstyle={AppTextStyle.bodyTiny} color={COLORS.Gray600}>
        {label}
      </Typography>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: COLORS.White,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 11,
    boxShadow: [
      {
        offsetX: 0,
        offsetY: 10,
        blurRadius: 15,
        spreadDistance: -3,
        color: '#0000001A',
      },
      {
        offsetX: 0,
        offsetY: 4,
        blurRadius: 6,
        spreadDistance: -4,
        color: '#0000001A',
      },
    ],
  },
  icon: {
    padding: 12,
    backgroundColor: COLORS.Gray100,
    borderRadius: 12,
  },
});
