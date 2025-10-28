import React, { useReducer, useCallback, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import Header from '../app_reuseable/components/Header';
import Card from '../app_reuseable/components/Card';
import CusButton from '../app_reuseable/components/CusButton';

// Types
interface Crypto {
  id: string;
  name: string;
  symbol: string;
  price: number;
  holdings: number;
  change24h: number;
}

interface PortfolioState {
  cryptos: Crypto[];
  lastUpdated: Date;
}

type PortfolioAction =
  | { type: 'BUY_CRYPTO'; payload: { id: string; amount: number } }
  | { type: 'SELL_CRYPTO'; payload: { id: string; amount: number } }
  | { type: 'UPDATE_PRICES'; payload: Crypto[] }
  | { type: 'REFRESH_PRICES' };

// Initial state dengan data crypto BTC, ETH, XRP
const initialState: PortfolioState = {
  cryptos: [
    {
      id: '1',
      name: 'Bitcoin',
      symbol: 'BTC',
      price: 67850.50,
      holdings: 0.5,
      change24h: 2.5,
    },
    {
      id: '2',
      name: 'Ethereum',
      symbol: 'ETH',
      price: 3420.75,
      holdings: 2.3,
      change24h: -1.2,
    },
    {
      id: '3',
      name: 'Ripple',
      symbol: 'XRP',
      price: 0.6234,
      holdings: 1000,
      change24h: 5.8,
    },
  ],
  lastUpdated: new Date(),
};

// Reducer untuk mengelola state portfolio
function portfolioReducer(state: PortfolioState, action: PortfolioAction): PortfolioState {
  switch (action.type) {
    case 'BUY_CRYPTO':
      return {
        ...state,
        cryptos: state.cryptos.map((crypto) =>
          crypto.id === action.payload.id
            ? { ...crypto, holdings: crypto.holdings + action.payload.amount }
            : crypto
        ),
      };

    case 'SELL_CRYPTO':
      return {
        ...state,
        cryptos: state.cryptos.map((crypto) =>
          crypto.id === action.payload.id
            ? {
                ...crypto,
                holdings: Math.max(0, crypto.holdings - action.payload.amount)
              }
            : crypto
        ),
      };

    case 'UPDATE_PRICES':
      return {
        ...state,
        cryptos: action.payload,
        lastUpdated: new Date(),
      };

    case 'REFRESH_PRICES':
      return {
        ...state,
        cryptos: state.cryptos.map((crypto) => ({
          ...crypto,
          price: crypto.price * (1 + (Math.random() * 0.1 - 0.05)), // Simulasi perubahan harga +/- 5%
          change24h: Math.random() * 10 - 5, // Random change -5% to +5%
        })),
        lastUpdated: new Date(),
      };

    default:
      return state;
  }
}

export default function CryptoPortfolio() {
  const [state, dispatch] = useReducer(portfolioReducer, initialState);
  const [selectedCrypto, setSelectedCrypto] = useState<string | null>(null);

  // useCallback: Memoize fungsi buy untuk menghindari re-render
  const handleBuy = useCallback((cryptoId: string, symbol: string) => {
    const amounts = {
      'BTC': 0.1,
      'ETH': 0.5,
      'XRP': 100,
    };

    const amount = amounts[symbol as keyof typeof amounts] || 1;
    dispatch({ type: 'BUY_CRYPTO', payload: { id: cryptoId, amount } });

    Alert.alert(
      'Pembelian Berhasil',
      `Anda telah membeli ${amount} ${symbol}`,
      [{ text: 'OK' }]
    );
  }, []);

  // useCallback: Memoize fungsi sell
  const handleSell = useCallback((cryptoId: string, symbol: string) => {
    const amounts = {
      'BTC': 0.1,
      'ETH': 0.5,
      'XRP': 100,
    };

    const amount = amounts[symbol as keyof typeof amounts] || 1;
    dispatch({ type: 'SELL_CRYPTO', payload: { id: cryptoId, amount } });

    Alert.alert(
      'Penjualan Berhasil',
      `Anda telah menjual ${amount} ${symbol}`,
      [{ text: 'OK' }]
    );
  }, []);

  // useCallback: Memoize fungsi refresh
  const handleRefresh = useCallback(() => {
    dispatch({ type: 'REFRESH_PRICES' });
    Alert.alert(
      'Harga Diperbarui',
      'Harga crypto telah diperbarui dengan data terbaru',
      [{ text: 'OK' }]
    );
  }, []);

  // useMemo: Hitung total portfolio value
  const totalPortfolioValue = useMemo(() => {
    return state.cryptos.reduce((total, crypto) => {
      return total + (crypto.price * crypto.holdings);
    }, 0);
  }, [state.cryptos]);

  // useMemo: Format currency
  const formattedTotalValue = useMemo(() => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(totalPortfolioValue);
  }, [totalPortfolioValue]);

  // useMemo: Sorted cryptos by value
  const sortedCryptos = useMemo(() => {
    return [...state.cryptos].sort((a, b) => {
      const valueA = a.price * a.holdings;
      const valueB = b.price * b.holdings;
      return valueB - valueA;
    });
  }, [state.cryptos]);

  // useMemo: Calculate individual crypto values
  const cryptoValues = useMemo(() => {
    return state.cryptos.map(crypto => ({
      id: crypto.id,
      value: crypto.price * crypto.holdings,
    }));
  }, [state.cryptos]);

  return (
    <ScrollView style={styles.container}>
      {/* Header Component */}
      <Header title="CRYPTO PORTFOLIO" />

      {/* Portfolio Summary */}
      <View style={styles.summaryContainer}>
        <Text style={styles.summaryTitle}>Total Portfolio Value</Text>
        <Text style={styles.summaryValue}>{formattedTotalValue}</Text>
        <Text style={styles.lastUpdated}>
          Last Updated: {state.lastUpdated.toLocaleTimeString()}
        </Text>
      </View>

      {/* Refresh Button */}
      <View style={styles.buttonContainer}>
        <CusButton
          title="🔄 Refresh Prices"
          onPress={handleRefresh}
        />
      </View>

      {/* Crypto Cards */}
      <View style={styles.cardsContainer}>
        <Text style={styles.sectionTitle}>Your Crypto Holdings:</Text>

        {sortedCryptos.map((crypto, index) => {
          const cryptoValue = cryptoValues.find(cv => cv.id === crypto.id)?.value || 0;
          const isProfit = crypto.change24h > 0;

          return (
            <View key={crypto.id}>
              <Card
                no={index + 1}
                title={`${crypto.name} (${crypto.symbol})`}
                subTitle={`Holdings: ${crypto.holdings.toFixed(4)} | Price: $${crypto.price.toFixed(2)}`}
              />

              {/* Crypto Details */}
              <View style={styles.detailsContainer}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Value:</Text>
                  <Text style={styles.detailValue}>
                    ${cryptoValue.toFixed(2)}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>24h Change:</Text>
                  <Text style={[
                    styles.changeValue,
                    isProfit ? styles.profit : styles.loss
                  ]}>
                    {isProfit ? '▲' : '▼'} {Math.abs(crypto.change24h).toFixed(2)}%
                  </Text>
                </View>

                {/* Buy/Sell Buttons */}
                <View style={styles.actionButtons}>
                  <View style={styles.halfButton}>
                    <CusButton
                      title={`Buy ${crypto.symbol}`}
                      onPress={() => handleBuy(crypto.id, crypto.symbol)}
                    />
                  </View>
                  <View style={styles.halfButton}>
                    <CusButton
                      title={`Sell ${crypto.symbol}`}
                      onPress={() => handleSell(crypto.id, crypto.symbol)}
                    />
                  </View>
                </View>
              </View>
            </View>
          );
        })}
      </View>

      {/* Footer Info */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          💡 Tip: Prices are simulated and update when you refresh
        </Text>
        <Text style={styles.footerText}>
          🚀 Built with useReducer, useCallback & useMemo
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0e27',
  },
  summaryContainer: {
    backgroundColor: '#1a1f3a',
    padding: 25,
    margin: 20,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#12e1b4',
  },
  summaryTitle: {
    fontSize: 16,
    color: '#959595',
    marginBottom: 10,
  },
  summaryValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#12e1b4',
    marginBottom: 5,
  },
  lastUpdated: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  cardsContainer: {
    paddingHorizontal: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 10,
    marginBottom: 15,
    marginTop: 10,
  },
  detailsContainer: {
    backgroundColor: '#1a1f3a',
    marginHorizontal: 20,
    marginTop: -10,
    marginBottom: 20,
    padding: 15,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  detailLabel: {
    fontSize: 14,
    color: '#959595',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  changeValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  profit: {
    color: '#4CAF50',
  },
  loss: {
    color: '#f44336',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    gap: 10,
  },
  halfButton: {
    flex: 1,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  footerText: {
    fontSize: 12,
    color: '#666',
    marginVertical: 5,
    textAlign: 'center',
  },
});
