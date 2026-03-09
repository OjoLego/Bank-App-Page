import { FlatList, ListRenderItem, StyleSheet, View } from 'react-native';
import React from 'react';
import { COLORS } from '../theme/colors';
import { Transaction } from '../data';
import { ICONS } from '../theme/icons';
import { AppTextStyle, Typography } from './Typography';
import { formatNumber } from '../utils/formatters';
import { Spacer } from './Spacer';

type Props = {
  transactions: Transaction[];
};

export const RecentTransactions = ({ transactions }: Props) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={transactions}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        scrollEnabled={false}
        ItemSeparatorComponent={Separator}
      />
    </View>
  );
};

const Separator = () => <View style={styles.divider} />;

const getTransactionStyle = (type: 'credit' | 'debit') => ({
  icon: type === 'credit' ? ICONS.Down_Arrow : ICONS.Up_Arrow,
  backgroundColor: type === 'credit' ? COLORS.Green50 : COLORS.Red50,
  amountText: type === 'credit' ? COLORS.Green700 : COLORS.Gray900,
});

const getStatusStyle = (type: 'success' | 'pending' | 'failed') => {
  const map: Record<
    'success' | 'pending' | 'failed',
    { bg: string; text: string }
  > = {
    success: { bg: COLORS.Green50, text: COLORS.Green700 },
    pending: { bg: COLORS.Yellow50, text: COLORS.Yellow500 },
    failed: { bg: COLORS.Red50, text: COLORS.Red600 },
  };

  return map[type];
};

const renderItem: ListRenderItem<Transaction> = ({ item }) => {
  const { icon, backgroundColor, amountText } = getTransactionStyle(item.type);

  const { bg, text: statusTextColor } = getStatusStyle(item.status);

  return (
    <View style={styles.itemContainer}>
      <View style={[styles.icon, { backgroundColor }]}>
        {React.createElement(icon)}
      </View>
      <Spacer width={12} />
      <View style={[styles.column, styles.fill]}>
        <Typography
          textstyle={AppTextStyle.bodyMediumMedium}
          color={COLORS.Gray900}
        >
          {item.description}
        </Typography>
        <Spacer height={4} />
        <Typography textstyle={AppTextStyle.bodySmall} color={COLORS.Gray500}>
          {item.date}
        </Typography>
      </View>
      <View style={[styles.column, styles.alignEnd]}>
        <Typography textstyle={AppTextStyle.bodyMedium} color={amountText}>
          {item.type === 'credit'
            ? `+₦${formatNumber(item.amount)}`
            : `-₦${formatNumber(item.amount)}`}
        </Typography>
        <Spacer height={4} />
        <View style={[styles.statusContainer, { backgroundColor: bg }]}>
          <Typography textstyle={AppTextStyle.bodyTiny} color={statusTextColor}>
            {item.status}
          </Typography>
        </View>
      </View>
    </View>
  );
};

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
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fill: {
    flex: 1,
  },
  icon: {
    padding: 10,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  column: {
    flexDirection: 'column',
  },
  statusContainer: {
    paddingHorizontal: 18,
    paddingVertical: 2,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    marginVertical: 12,
    height: 1,
    backgroundColor: COLORS.Gray100,
    borderRadius: 1,
  },
  alignEnd: {
    alignItems: 'center',
  },
});
