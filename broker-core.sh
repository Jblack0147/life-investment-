#!/data/data/com.termux/files/usr/bin/bash

echo "🚀 Launching Life Investment Broker..."
mkdir -p ~/VANTA/Broker
cp -r * ~/VANTA/Broker/
echo "✅ Broker core files deployed to ~/VANTA/Broker"
termux-open-url https://jblack0147.github.io/life-investment-/
