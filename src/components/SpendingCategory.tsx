import { FlatList, ListRenderItem, StyleSheet, View } from 'react-native';
import React from 'react';
import { COLORS } from '../theme/colors';
import { Category } from '../data';
import { AppTextStyle, Typography } from './Typography';
import { formatNumber } from '../utils/formatters';
import { Spacer } from './Spacer';

type Props = {
  categories: Category[];
};

export const SpendingCategory = ({ categories }: Props) => {
  const total = categories.reduce((sum, item) => sum + item.amount, 0);

  const renderItem: ListRenderItem<Category> = ({ item }) => {
    const percentage = (item.amount / total) * 100;
    return (
      <View style={styles.column}>
        <View style={styles.row}>
          <Typography
            textstyle={AppTextStyle.bodyMediumMedium}
            color={COLORS.Gray900}
            style={styles.fill}
          >
            {item.label}
          </Typography>
          <Typography textstyle={AppTextStyle.bodyMediumMedium} color={COLORS.Gray900}>
            {`₦${formatNumber(item.amount)}`}
          </Typography>
        </View>
        <Spacer height={8} />
        <View style={styles.dividerBackground}>
          <View
            style={[
              styles.divider,
              { width: `${percentage}%`, backgroundColor: COLORS.Gray900 },
            ]}
          />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        scrollEnabled={false}
        ItemSeparatorComponent={Separator}
      />
    </View>
  );
};

const Separator = () => <View style={styles.itemSpacer} />;

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    backgroundColor: COLORS.White,
    padding: 16,
    boxShadow: [
      {
        offsetX: 0,
        offsetY: 1,
        blurRadius: 2,
        spreadDistance: 0,
        color: '#0000000D',
      },
    ],
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  column: {
    flexDirection: 'column',
  },
  dividerBackground: {
    width: '100%',
    height: 8,
    backgroundColor: COLORS.Gray100,
    borderRadius: 4,
    overflow: 'hidden',
  },
  divider: {
    height: 8,
    borderRadius: 4,
  },
  fill: {
    flex: 1,
  },
  itemSpacer: {
    height: 12
  }
});
