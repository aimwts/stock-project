import yfinance as yf
import json
import sys

def get_stocks():
    # Added your new tickers here
    tickers = ["AAPL", "TSLA", "GOOGL", "BTC-USD", "AMD", "DOCS", "INTC", "TSM", "NVDA", "QQQ", "SPY"]
    data = {}
    
    try:
        for ticker in tickers:
            stock = yf.Ticker(ticker)
            price = stock.fast_info['last_price']
            data[ticker] = round(price, 2)
        print(json.dumps(data))
    except Exception as e:
        print(json.dumps({"error": str(e)}))

if __name__ == "__main__":
    get_stocks()
