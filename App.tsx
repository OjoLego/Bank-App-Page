import {
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { CONSTANTS } from './src/constants';
import { Header } from './src/components/Header';
import { COLORS } from './src/theme/colors';
import { TotalBalance } from './src/components/TotalBalance';
import { Spacer } from './src/components/Spacer';
import { ActionButton } from './src/components/ActionButton';
import { AppTextStyle, Typography } from './src/components/Typography';
import { AccountCard } from './src/components/AccountCard';
import {
  mockAccount,
  mockAccounts,
  mockSpendingByCategory,
  mockTransactions,
  mockUser,
} from './src/data';
import { ICONS } from './src/theme/icons';
import { RecentTransactions } from './src/components/RecentTransactions';
import { SpendingCategory } from './src/components/SpendingCategory';

function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const { width: screenWidth } = useWindowDimensions();
  const CARD_WIDTH = screenWidth - 60;
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.blueBackground}>
          <View style={styles.content}>
            <Header user={mockUser} />
            <Spacer height={32} />
            <TotalBalance account={mockAccount} />
            <Spacer height={48} />
            <View style={styles.topActions}>
              <ActionButton icon="Transfer" label="Transfer" />
              <ActionButton icon="Airtime" label="Airtime" />
              <ActionButton icon="Data" label="Data" />
              <ActionButton icon="Bills" label="Bills" />
            </View>
          </View>
        </View>
        <View style={styles.content}>
          <View style={styles.bottomActions}>
            <ActionButton icon="Transfer" label="Transfer" />
            <ActionButton icon="Airtime" label="Airtime" />
            <ActionButton icon="Qr_Pay" label="Qr_Pay" />
            <View style={styles.actionButtonWidth} />
          </View>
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
            <AccountCard key={account.id} account={account} width={CARD_WIDTH} />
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
}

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
    height: 348,
    backgroundColor: COLORS.Slate800,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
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
});

export default App;
