import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import React from 'react';
import { Header } from '../components/Header';
import { Spacer } from '../components/Spacer';
import { TotalBalance } from '../components/TotalBalance';
import { ActionButton } from '../components/ActionButton';
import { AppTextStyle, Typography } from '../components/Typography';
import { COLORS } from '../theme/colors';
import {
  mockAccount,
  mockAccounts,
  mockSpendingByCategory,
  mockTransactions,
  mockUser,
} from '../data';
import { AccountCard } from '../components/AccountCard';
import { ICONS } from '../theme/icons';
import { RecentTransactions } from '../components/RecentTransactions';
import { SpendingCategory } from '../components/SpendingCategory';
import { CONSTANTS } from '../constants';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const { width: screenWidth } = useWindowDimensions();
  const CARD_WIDTH = screenWidth - 60;
  const NUM_COLUMNS = 4;
  const itemWidth =
    (screenWidth - CONSTANTS.screenPadding * 2 * (NUM_COLUMNS - 1)) /
    NUM_COLUMNS;

  const items = [
    { label: 'Transfer', icon: 'Transfer', path: 'Transfer' },
    { label: 'Airtime', icon: 'Airtime', path: 'Airtime' },
    { label: 'Data', icon: 'Data', path: 'Data' },
    { label: 'Bills', icon: 'Bills', path: 'Bills' },
    { label: 'Loans', icon: 'Loans', path: 'Loans' },
    { label: 'Cards', icon: 'Cards', path: 'Cards' },
    { label: 'Qr_Pay', icon: 'Qr_Pay', path: 'QrPay' },
  ] as const;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.blueBackground}>
          <View style={styles.content}>
            <Header user={mockUser} />
            <Spacer height={32} />
            <TotalBalance account={mockAccount} />
          </View>
        </View>
        <View style={styles.content}>
          <FlatList
            data={items}
            scrollEnabled={false}
            keyExtractor={item => item.label}
            renderItem={({ item }) => (
              <Pressable onPress={() => navigation.navigate(item.path)}>
                <View>
                  <ActionButton
                    icon={item.icon}
                    label={item.label}
                    width={itemWidth}
                  />
                </View>
              </Pressable>
            )}
            numColumns={NUM_COLUMNS}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.gap12}
            style={styles.overlap}
          />
          <Spacer height={38} />
          <Typography textstyle={AppTextStyle.heading7} color={COLORS.Gray900}>
            {'My Accounts'}
          </Typography>
          <Spacer height={16} />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={CARD_WIDTH + 22}
          decelerationRate="fast"
          contentContainerStyle={styles.scrollContent}
        >
          {mockAccounts.map(account => (
            <AccountCard
              key={account.id}
              account={account}
              width={CARD_WIDTH}
            />
          ))}
        </ScrollView>
        <View style={styles.content}>
          <Spacer height={16} />
          <View style={styles.indicatorContainer}>
            <View style={styles.indicator} />
          </View>
          <Spacer height={38} />
          <Spacer height={24} />
          <View style={styles.textIconRow}>
            <Typography
              textstyle={AppTextStyle.heading7}
              color={COLORS.Gray900}
              style={styles.container}
            >
              {'Recent Transactions'}
            </Typography>
            <Typography
              textstyle={AppTextStyle.bodyMediumMedium}
              color={COLORS.Indigo500}
            >
              {'See All'}
            </Typography>
            <Spacer width={4} />
            <ICONS.Right_Arrow />
          </View>
          <Spacer height={16} />
          <RecentTransactions transactions={mockTransactions.slice(0, 3)} />
          <Spacer height={24} />
          <Spacer height={38} />
          <Typography textstyle={AppTextStyle.heading7} color={COLORS.Gray900}>
            {'Spending by Category'}
          </Typography>
          <Spacer height={16} />
          <SpendingCategory categories={mockSpendingByCategory} />
          <Spacer height={50} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  topActions: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  bottomActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  blueBackground: {
    backgroundColor: COLORS.Slate800,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingBottom: 128,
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
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingTop: 24,
    paddingHorizontal: CONSTANTS.screenPadding,
  },
  indicatorContainer: {
    alignItems: 'center',
  },
  indicator: {
    backgroundColor: COLORS.Slate800,
    borderRadius: 12,
    height: 4,
    width: 12,
  },
  textIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButtonWidth: {
    width: 60,
  },
  scrollContent: {
    paddingHorizontal: 20,
    gap: 22,
  },
  gap12: {
    gap: 12,
  },
  columnWrapper: {
    gap: 20,
    paddingHorizontal: CONSTANTS.screenPadding,
  },
  overlap: { marginTop: -80 },
});
